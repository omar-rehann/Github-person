  let input = document.getElementById("enter");
  let btn = document.getElementById("get");
  let parent = document.querySelector(".content");

  btn.onclick = function() {
      getdata();
  };

  function getdata() {
      parent.innerHTML = ""; // تصفير النتائج السابقة
      const username = input.value.trim();
      if (username === "") {
          alert("Please Enter Name")
          return;
      }

      const request = new XMLHttpRequest();
      request.open("GET", `https://api.github.com/users/${username}/repos`);
      request.send();

      request.onreadystatechange = function() {
          if (request.readyState === 4 && request.status === 200) {
              const data = JSON.parse(this.responseText);
              console.log(data)
              if (data.length === 0) {
                  parent.innerHTML = "<p>   Please Not Found The User Name .</p>";
                  return;
              }

              const avatar = data[0].owner.avatar_url;
              const login = data[0].owner.login;

              const userInfo = `
            <div class="info">
              <img src="${avatar}" alt="User Avatar">
              <h4>${login}</h4>
            </div>
          `;
              parent.innerHTML += userInfo;

              let table = `
            <table>
              <tr>
                <th>ID</th>
                <th> Name Repo</th>
                <th>Status</th>
                <th> Link Repo</th>
              </tr>
          `;

              data.forEach((repo, i) => {
                  table += `
              <tr>
                <td>${i + 1}</td>
                <td>${repo.name}</td>
                <td>${repo.visibility}</td>
                <td><a href="${repo.html_url}" target="_blank">View</a></td>
              </tr>
            `;
              });

              table += "</table>";
              parent.innerHTML += table;
          }
      };
  }