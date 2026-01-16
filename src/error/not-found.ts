class NotFoundEror extends Error {
  constructor(message, code) {
    super(message);
    this.code = "ERR_NOT_FOUND";
  }
}

export default NotFoundEror;
