/**
 * Resilient Agent Orchestrator WebSocket Client
 * Connects to /ws on the backend with automatic reconnect and error boundaries.
 */

type MessageHandler = (data: any) => void;

class AgentWebSocketClient {
  private ws: WebSocket | null = null;
  private handlers: Set<MessageHandler> = new Set();
  private isConnecting: boolean = false;
  private reconnectTimeout: any = null;
  private pingInterval: any = null;
  private retryCount: number = 0;
  private maxRetries: number = 10;

  constructor() {
    // Lazy connect when in browser environment
    if (typeof window !== 'undefined') {
      this.connect();
    }
  }

  public connect(): void {
    if (typeof window === 'undefined') return;
    if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) {
      return;
    }
    if (this.isConnecting) return;

    this.isConnecting = true;
    try {
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${protocol}//${window.location.host}/ws`;

      this.ws = new WebSocket(wsUrl);

      this.ws.onopen = () => {
        this.isConnecting = false;
        this.retryCount = 0;
        // Start ping heartbeat
        this.startPing();
      };

      this.ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          this.handlers.forEach(handler => {
            try {
              handler(data);
            } catch (err) {
              console.warn('[WS Client Handler Error]:', err);
            }
          });
        } catch {
          // Non-JSON frame ignored
        }
      };

      this.ws.onerror = (_err) => {
        // Defensive suppression to prevent unhandled rejection in browser
        this.isConnecting = false;
      };

      this.ws.onclose = () => {
        this.isConnecting = false;
        this.stopPing();
        this.ws = null;
        this.scheduleReconnect();
      };
    } catch {
      this.isConnecting = false;
      this.scheduleReconnect();
    }
  }

  private scheduleReconnect(): void {
    if (this.reconnectTimeout) clearTimeout(this.reconnectTimeout);
    if (this.retryCount >= this.maxRetries) return;

    const delay = Math.min(1000 * Math.pow(1.5, this.retryCount), 15000);
    this.retryCount++;
    this.reconnectTimeout = setTimeout(() => {
      this.connect();
    }, delay);
  }

  private startPing(): void {
    this.stopPing();
    this.pingInterval = setInterval(() => {
      if (this.ws && this.ws.readyState === WebSocket.OPEN) {
        try {
          this.ws.send(JSON.stringify({ type: 'ping' }));
        } catch {}
      }
    }, 20000);
  }

  private stopPing(): void {
    if (this.pingInterval) {
      clearInterval(this.pingInterval);
      this.pingInterval = null;
    }
  }

  public subscribe(handler: MessageHandler): () => void {
    this.handlers.add(handler);
    return () => {
      this.handlers.delete(handler);
    };
  }

  public send(payload: any): boolean {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      try {
        this.ws.send(JSON.stringify(payload));
        return true;
      } catch {
        return false;
      }
    }
    return false;
  }

  public dispatchTask(agentId: string, prompt: string, tools: string[] = []): void {
    this.send({
      type: 'dispatch_task',
      agentId,
      prompt,
      tools
    });
  }

  public syncState(key: string, value: any): void {
    this.send({
      type: 'sync_state',
      key,
      value
    });
  }
}

export const agentWs = new AgentWebSocketClient();
