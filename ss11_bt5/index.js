let canNang = +(prompt("Nhập cân nặng của bạn (kg)."));
let chieuCao = +(prompt("Nhập cân chiều cao của bạn (m)."));
let chiSo = canNang / (chieuCao*chieuCao);
alert( `Chỉ số BMI của bạn là ${chiSo}`);