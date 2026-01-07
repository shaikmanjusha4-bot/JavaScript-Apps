// API calling with async await
const getDetails = async () => {
  // request data gathering logic
  let userid = document.getElementById("userid").value;
  let para = document.getElementById("simple");
  let result = document.getElementById("sample");

  para.style.display = "block";

  try {
    // API calls
    const [userresult, postresult] = await Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/users/${userid}`),
      fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userid}`),
    ]);

    const userdata = await userresult.json();
    const postdata = await postresult.json();

    // display result
    result.innerHTML = `
            <h2>${userdata.name}</h2>
            <p>${userdata.email}</p>
            <h3>Posts:</h3>
            <ul>
            ${postdata.map((item) => `<li>${item.title}</li>`
            )}
            </ul>
        `;

    console.log(postdata);
  } catch (error) {
    result.innerHTML = "<h3>Something went wrong....</h3>";
    console.error(error);
  }
};
