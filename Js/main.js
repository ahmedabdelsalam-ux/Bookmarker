var siteNameInput = document.getElementById("siteName");
var siteUrlInput = document.getElementById("siteUrl");

var bookMarkList = [];

if (localStorage.getItem("content")) {
  bookMarkList = JSON.parse(localStorage.getItem("content"));
  display();
}

function add() {
  if (
    siteInputsValid(siteRegex.siteNameRegex, siteNameInput) &&
    siteInputsValid(siteRegex.siteUrlRegex, siteUrlInput)
  ) {
    var bookMark = {
      siteName: siteNameInput.value,
      siteUrl: siteUrlInput.value,
    };

    bookMarkList.push(bookMark);
    localStorage.setItem("content", JSON.stringify(bookMarkList));

    reset();
    display();
  } else {
    Swal.fire({
      icon: "error",
      title: "Error",
      text: ` the first chrscter is capital && Enter more than 3 character in siteName  && Enter valid URL`,
    });
  }
}

function reset() {
  siteNameInput.value = "";
  siteUrlInput.value = "";
  siteNameInput.classList.remove("is-valid");
  siteUrlInput.classList.remove("is-valid");
}

function display() {
  var crtona = "";
  for (var i = 0; i < bookMarkList.length; i++) {
    crtona += `
        <tr>
              <td>${i + 1}</td>
              <td>${bookMarkList[i].siteName}</td>
              <td>
                <button  onclick="visitSite(${i})" class="btn btn-dark">
                  <i class="fa-solid fa-eye"></i>
                  Visit
                </button>
              </td>
              <td>
                <button onclick="del(${i})" class="btn btn-danger">
                  <i class="fa-solid fa-trash-can"></i>
                  Delete
                </button>
              </td>
            </tr>
        `;
  }
  document.getElementById("tableContent").innerHTML = crtona;
}


function visitSite(index) {
  window.open(bookMarkList[index].siteUrl, "_blank");
}

function del(index) {
  bookMarkList.splice(index, 1);
  localStorage.setItem("content", JSON.stringify(bookMarkList));
  display();
}

var siteRegex = {
  siteNameRegex: /^[A-Z][a-z_\sA-Z]{2,}$/,
  siteUrlRegex: /^(https?:\/\/)?(www\.)?[a-zA-Z0-9\-]+\.[a-z]{2,}(\/\S*)?$/,
};

function siteInputsValid(regex, siteInputs) {
  if (regex.test(siteInputs.value)) {
    siteInputs.classList.add("is-valid");
    siteInputs.classList.remove("is-invalid");
    return true;
  } else {
    siteInputs.classList.add("is-invalid");
    siteInputs.classList.remove("is-valid");
    return false;
  }
}
