const Email_regex=/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/



export  const isValidEmail = (email:string):boolean => {
  if (!email||email.length >254) {
      return false;
  }
  return Email_regex.test(email.trim())
    //
    //
    //
    // if(email.length ==0){
    //     return 'please fill Email field';
    // }  else if (email
    //     .toLowerCase()
    //     .match(
    //         /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    //     )){
    //     return null;
    // }
    // else {
    //     return "please enter valid email address";
    // }
}

export const isValidPassword = (password:string):string|null => {
    if (password.length ==0){
        return 'please fill password field';

    }else if(password.length <=6){
        return 'password must be at least 7 characters';
    }
    return null;

};