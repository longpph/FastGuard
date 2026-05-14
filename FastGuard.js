function checkinfo() {
let playerName = prompt("Chào mừng đến với HeroQuest! Nhập tên của bạn:");
if (playerName==null){
    alert("Xin vui lòng nhập tên");
} else {
    alert("Chào " + playerName);
    let isAdult = confirm("Bạn đã đủ 18 tuổi chưa?");
    if (isAdult == true) {
        alert("Chúc bạn chơi game vui vẻ!");
    } else {
        alert("Bạn chưa đủ 18 tuổi. Từ chối truy cập");
    }
}}
checkinfo()