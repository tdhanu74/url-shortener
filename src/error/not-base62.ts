class NotBase62Error extends Error {
  constructor(message, code) {
    super(message);
    this.code = "ERR_NOT_BASE62";
  }
}

export default NotBase62Error;
