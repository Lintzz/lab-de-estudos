export async function signIn({ username, password }) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username === "alex" && password === "lintz") {
        resolve();
      } else {
        reject();
      }
    }, 1000);
  });
}
