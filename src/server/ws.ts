type CallbackType = (data?: any) => void;

class WebSocketClass {
  private url: string;
  private maxRetry: number;
  private socket: WebSocket | null;
  private retryNum: number;
  private onOpenCallback: CallbackType | null;
  private onMessageCallback: CallbackType | null;
  private onCloseCallback: CallbackType | null;
  private onErrorCallback: CallbackType | null;

  constructor(url: string, maxRetry = 3) {
    this.url = url;
    this.maxRetry = maxRetry;
    this.socket = null;
    this.retryNum = 0;
    this.onMessageCallback = null;
    this.onOpenCallback = null;
    this.onCloseCallback = null;
    this.onErrorCallback = null;
  }

  connect() {
    this.socket = new WebSocket(this.url);

    this.socket.onopen = () => {
      if (this.onOpenCallback) {
        this.onOpenCallback();
      }
      this.retryNum = 0; // 重置重试次数
    };

    this.socket.onmessage = (event) => {
      if (this.onMessageCallback) {
        this.onMessageCallback(event.data);
      }
    };

    this.socket.onclose = (event) => {
      if (this.onCloseCallback) {
        this.onCloseCallback();
      }
    };

    this.socket.onerror = (error) => {
      if (this.onErrorCallback) {
        this.onErrorCallback(error);
      }
      // 尝试重新连接
      if (this.retryNum < this.maxRetry) {
        console.log(
          `WebSocket连接失败，正在尝试重新连接，重试次数: ${this.retryNum + 1}`
        );
        setTimeout(() => {
          this.connect();
          this.retryNum++;
        }, 1000); // 等待1秒后重连
      } else {
        console.log(`WebSocket连接失败，已达到最大重试次数: ${this.maxRetry}`);
      }
    };
  }

  send(data: any) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(data);
    } else {
      console.error("WebSocket is not connected.");
    }
  }

  close() {
    if (this.socket) {
      this.socket.close();
    }
  }

  setOnMessageCallback(callback: CallbackType) {
    this.onMessageCallback = callback;
  }

  setOnOpenCallback(callback: CallbackType) {
    this.onOpenCallback = callback;
  }

  setOnCloseCallback(callback: CallbackType) {
    this.onCloseCallback = callback;
  }

  setOnErrorCallback(callback: CallbackType) {
    this.onErrorCallback = callback;
  }
}

const host = "ws://testgalaxy.personalbio.cn:8060/system";

const ws = new WebSocketClass(host + `/websocket/`, 5);

ws.setOnOpenCallback(() => {
  console.log("websocket连接成功");
});

ws.connect();

export default ws;
