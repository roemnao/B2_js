
function question(hour, outerText) { 
    if (hour <= 5 || hour >= 18){
        outerText.textContent = "Buổi tối ăn gì?"; 
    }
    else if (hour >= 14){
        outerText.textContent = "Buổi trưa ăn gì?"; 
    }
    else if (hour >= 12){
        outerText.textContent = "Buổi chiều ăn gì?"; 
    }
    else{
        outerText.textContent = "Buổi sáng ăn gì?"; 
    }
}
function randomFood(foods) {
    return foods[Math.floor(Math.random() * foods.length)];
}
function suggestFood(hour, outerText, morningFoods, lunchFoods, afternoonFoods, eveningFoods) {
    if (hour <= 5 || hour >= 18) {
        outerText.textContent = randomFood(eveningFoods);
    } else if (hour >= 14) {
        outerText.textContent = randomFood(lunchFoods);
    } else if (hour >= 12) {
        outerText.textContent = randomFood(afternoonFoods) ;
    } else {
        outerText.textContent = randomFood(morningFoods);
    }
}

let mainText = document.getElementById("mainText");
let foodText = document.getElementById("foodText");
let mainBtn = document.getElementById("mainBtn");
let currentHour = new Date().getHours();

let morningFoods = ["Phở", "Bún chả", "Cơm tấm", "Bánh mì", "Gỏi cuốn", "Xôi xéo", "Bánh cuốn", "Cháo lòng", "Hủ tiếu", "Bánh bao"];
let lunchFoods = ["Cơm tấm", "Phở", "Bún chả", "Cơm gà", "Bún thịt nướng", "Cơm rang dưa bò", "Bún đậu mắm tôm", "Mì xào bò", "Cơm sườn", "Bún cá"];
let afternoonFoods = ["Bún bò Huế", "Bún riêu", "Bánh canh", "Mì Quảng", "Bánh xèo", "Bánh tráng trộn", "Bánh bột lọc", "Chè", "Bánh khọt", "Ốc luộc"];
let eveningFoods = ["Lẩu", "Cá kho tộ", "Gà nướng", "Bò lúc lắc", "Cá chiên", "Thịt kho tàu", "Canh chua", "Sườn xào chua ngọt", "Đậu phụ sốt cà chua", "Rau muống xào tỏi"];

mainBtn.textContent = "đổi món";
question(currentHour, mainText);
suggestFood(currentHour, foodText, morningFoods, lunchFoods, afternoonFoods, eveningFoods);
mainBtn.onclick = function() {
    question(currentHour, mainText);
    suggestFood(currentHour, foodText, morningFoods, lunchFoods, afternoonFoods, eveningFoods);
}
