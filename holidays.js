const Holidays = (() => {
 const solar={'01-01':'Tết Dương lịch','02-03':'Ngày thành lập Đảng','02-14':'Lễ Tình nhân','03-08':'Quốc tế Phụ nữ','04-30':'Ngày Giải phóng miền Nam','05-01':'Quốc tế Lao động','05-19':'Ngày sinh Chủ tịch Hồ Chí Minh','06-01':'Quốc tế Thiếu nhi','07-27':'Ngày Thương binh Liệt sĩ','09-02':'Quốc khánh Việt Nam','10-20':'Ngày Phụ nữ Việt Nam','11-20':'Ngày Nhà giáo Việt Nam','12-24':'Đêm Giáng sinh','12-25':'Giáng sinh'};
 const lunar={'01-01':'Tết Nguyên đán','01-02':'Mùng 2 Tết','01-03':'Mùng 3 Tết','01-15':'Rằm tháng Giêng','03-10':'Giỗ Tổ Hùng Vương','04-15':'Lễ Phật Đản','05-05':'Tết Đoan Ngọ','07-15':'Lễ Vu Lan','08-15':'Tết Trung thu','12-23':'Ông Công Ông Táo'};
 const key=(m,d)=>String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0');
 function get(date,ld){const a=[];if(solar[key(date.getMonth()+1,date.getDate())])a.push(solar[key(date.getMonth()+1,date.getDate())]);if(!ld.leap&&lunar[key(ld.month,ld.day)])a.push(lunar[key(ld.month,ld.day)]);return a;}
 return {get};
})();
