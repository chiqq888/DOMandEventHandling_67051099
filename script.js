document.getElementById('registerForm').addEventListener('submit', function(event) {
    
    event.preventDefault();

    const errorMessage = document.getElementById('errorMessage');
    errorMessage.textContent = '';

    const fullname = document.getElementById('fullname').value;
    const department = document.getElementById('department').value;
    const avatarUrl = document.getElementById('avatarUrl').value;

    if (fullname === '' || department === '') {
        errorMessage.textContent = 'กรุณากรอกชื่อ-นามสกุล และเลือกแผนกให้เรียบร้อย';
        return; 
    }

    const levelChecked = document.querySelector('input[name="level"]:checked');
    let level;
    if (levelChecked) { 
        level = levelChecked.value; 
    } else {
        level = 'ไม่ระบุ'
    }

    const skillsChecked = document.querySelectorAll('input[name="skills"]:checked');
    let skills = []; 
    for (let i = 0; i < skillsChecked.length; i++) {
        skills.push(skillsChecked[i].value);
    }

    const userData = {
        fullname: fullname,
        department: department,
        level: level,
        skills: skills,
        avatar: avatarUrl
    };

    console.log(userData); 
});

        // โค้ด JavaScript ในแต่ละขอ้จะถูกเขียนบริเวณนี้

        // const PreviewBtn = document.getElementById('btnPreview');
        // console.log(PreviewBtn);

        // const GetByClassName = document.getElementsByClassName('input-field');
        // console.log(GetByClassName);

        // const CssSelector = document.querySelector('input[name="level"]');
        // console.log(CssSelector);

        // const QuerySelector = document.querySelectorAll('[name="skills"]');
        // QuerySelector.forEach(el => {
        //     console.log(el)
        // })

        // function changed(value) {
        //     console.log(value)
        // }

        // const nameInput = document.getElementById("fullname");
        // const errorSpan = document.getElementById("nameError");
        // function validateNameLength(){
        //     const currentText = nameInput.value;
        //     if(currentText.length > 0 && currentText.length < 3) {
        //         errorSpan.innerText="ชื่อต้องยาวอย่างน้อย 3 ตัวอักษร";
        //     } else {
        //         errorSpan.innerText=""
        //     }
        // }

        // const card = document.getElementById("previewCard");
        // function changeBG() {
        //     card.style.backgroundColor="red"
        // }
        // function changeBG2() {
        //     card.style.backgroundColor=""
        // }

        // const regForm = document.getElementById('regForm');
        // regForm.addEventListener('submit', function(event) {
        //     event.preventDefault(); // ยับยั้งการ Refresh หน้าจอของ Form
        //     console.log("Event Type:", event.type);
        //     console.log("Target Element:", event.target);
        // });
        
        // const disName = document.getElementById("dispName");
        // nameInput.addEventListener("input", function(event) {
        //     const curText = event.target.value;
        //     if(curText === "") {
        //         disName.innerText="";
        //     } else {
        //         disName.innerText="ชื่อ: " + curText;;
        //     }
        // })
        
        // const allSkillsCheckboxes = document.querySelectorAll('input[name="skills"]');
        // const dispDetails = document.querySelector('#dispDetails');

        // allSkillsCheckboxes.forEach(function(checkbox) {
        //     checkbox.addEventListener('change', getSelectedSkills)
        // })

        // function getSelectedSkills() {
        //     const checkedBox = document.querySelectorAll('input[name="skills"]:checked');
        //     let selectedSkillsArray = [];
        //     checkedBox.forEach(function(checkbox) {
        //         selectedSkillsArray.push(checkbox.value);
        //     })
        //     showSelectedSkills(selectedSkillsArray);
        // }

        // function showSelectedSkills(selectedSkillsArray){
        //     if (selectedSkillsArray.length === 0) {
        //         dispDetails.innerHTML="รายละเอียด: -"
        //         return;
        //     }
        //     let htmlContent = "รายละเอียด: <ul>";
        //     for (let i = 0; i < selectedSkillsArray.length; i++) {
        //         htmlContent += `<li>${selectedSkillsArray[i]}</li>`;
        //     }
        //     htmlContent += "</ul>";

        //     dispDetails.innerHTML = htmlContent;
        // }

        // const avatarUrl = document.getElementById('avatarUrl');
        // const avatarImg = document.getElementById('avatarImg');

        // avatarUrl.addEventListener('input', function(event){
        //     const urlText = event.target.value;
        //     avatarImg.setAttribute("src",urlText)
        // })
