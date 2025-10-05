var siteNameInput = document.getElementById("siteName");
var siteUrlInput = document.getElementById("siteUrl");

var bookMarkList = [];

if (   localStorage.getItem("content")   ) {

  bookMarkList = JSON.parse( localStorage.getItem("content"));
  display();
}

function add() {
  var bookMark = {
    siteName: siteNameInput.value,
    siteUrl: siteUrlInput.value,
  };

  bookMarkList.push(bookMark);
  localStorage.setItem('content' , JSON.stringify(bookMarkList) )


  reset();
  display();
}

function reset() {
  siteNameInput.value = "";
  siteUrlInput.value = "";
}

function display() {
  var crtona = "";
  for (var i = 0; i < bookMarkList.length; i++) {
    crtona += `
         <tr>
              <td>${i+1}</td>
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

    bookMarkList.splice(index,1);
    localStorage.setItem('content' , JSON.stringify(bookMarkList) )
    display()

    
}

