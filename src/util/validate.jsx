export const checkValid = (email) => {
    const iSValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
    if(!iSValid) return "Email Id is not valid";
  }