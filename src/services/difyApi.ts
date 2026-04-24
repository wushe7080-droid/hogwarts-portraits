// Dify Chat API 封装
// 文档：https://docs.dify.ai/guides/application-publishing/developing-with-apis

const API_URL = import.meta.env.VITE_DIFY_API_URL || 'https://api.dify.ai/v1';
const API_KEY = import.meta.env.VITE_DIFY_API_KEY || '';

export interface DifyResponse {
  nono_chat: string;
  nono_post: string;
  nono_score: number;
}

export class DifyAPIError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = 'DifyAPIError';
  }
}

/**
 * 解析 Dify 的 answer 字段
 * 如果工作流已正确搭建，answer 是 JSON 字符串：{"nono_chat":"...","nono_post":"...","nono_score":10}
 * 如果工作流未搭建，answer 是普通文本，做兼容处理
 */
function parseAnswer(answer: string): DifyResponse {
  if (!answer || !answer.trim()) {
    return { nono_chat: '（诺诺没有回应）', nono_post: '', nono_score: 5 };
  }

  // 尝试解析为 JSON
  try {
    const parsed = JSON.parse(answer.trim());
    // 确认包含我们期望的字段
    if (parsed.nono_chat !== undefined && parsed.nono_score !== undefined) {
      return {
        nono_chat: String(parsed.nono_chat),
        nono_post: parsed.nono_post || '',
        nono_score: Number(parsed.nono_score) || 5,
      };
    }
  } catch {
    // 不是 JSON，继续向下走
  }

  // 兼容模式：answer 是普通文本（工作流未返回 JSON 时）
  // 尝试从文本中匹配情绪值
  let score = 5;
  if (answer.includes('开心') || answer.includes('高兴') || answer.includes('哈哈')) score = 10;
  else if (answer.includes('生气') || answer.includes('愤怒') || answer.includes('滚')) score = 1;
  else if (answer.includes('难过') || answer.includes('悲伤') || answer.includes('哭了')) score = 0;

  return {
    nono_chat: answer,
    nono_post: '',
    nono_score: score,
  };
}

/**
 * 发送消息到 Dify Chatflow
 */
export async function sendMessage(
  query: string,
  conversationId: string = '',
  userId: string = 'user-123'
): Promise<{ data: DifyResponse; conversationId: string }> {
  if (!API_KEY) {
    throw new DifyAPIError('API Key 未配置，请检查 .env 文件中的 VITE_DIFY_API_KEY');
  }

  const response = await fetch(`${API_URL}/chat-messages`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      inputs: {},
      query,
      response_mode: 'blocking',
      conversation_id: conversationId,
      user: userId,
    }),
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new DifyAPIError('权限验证失败，请检查 API Key 是否正确', 401);
    }
    if (response.status === 429) {
      throw new DifyAPIError('请求过于频繁，请稍后再试', 429);
    }
    const errText = await response.text().catch(() => '');
    throw new DifyAPIError(`API 错误 (${response.status}): ${errText || response.statusText}`, response.status);
  }

  const result = await response.json();

  // 解析 answer 字段
  const data = parseAnswer(result.answer);

  return {
    data,
    conversationId: result.conversation_id || conversationId,
  };
}

/**
 * 带超时的发送消息（默认 20 秒）
 */
export async function sendMessageWithTimeout(
  query: string,
  conversationId: string = '',
  userId: string = 'user-123',
  timeoutMs: number = 20000
): Promise<{ data: DifyResponse; conversationId: string }> {
  return Promise.race([
    sendMessage(query, conversationId, userId),
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new DifyAPIError('请求超时，请检查网络或 Dify 服务状态')), timeoutMs)
    ),
  ]);
}
