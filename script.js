// ==========================
// APTF FEDERATION SCRIPT
// ==========================

// ---------- CONFIG ----------

const MANDALS = {

    Nellore: [
        "Allur",
        "Ananthasagaram",
        "Anumasamudrampeta",
        "Atmakur",
        "Balayapalle",
        "Bogole",
        "Buchireddipalem",
        "Chejerla",
        "Chillakur",
        "Chittamur",
        "Dagadarthi",
        "Dakkili",
        "Doravarisatram",
        "Duttalur",
        "Gudur",
        "Indukurpet",
        "Jaladanki",
        "Kaligiri",
        "Kaluvoya",
        "Kavali",
        "Kodavalur",
        "Kondapuram",
        "Kota",
        "Kovur",
        "Manubolu",
        "Marripadu",
        "Muthukur",
        "Naidupeta",
        "Nellore",
        "Ozili",
        "Pellakur",
        "Podlakur",
        "Rapur",
        "Seetharamapuram",
        "Sangam",
        "Sullurpeta",
        "Sydapuram",
        "Tada",
        "Thotapalligudur",
        "Udayagiri",
        "Vakadu",
        "Varikuntapadu",
        "Venkatachalam",
        "Vinjamur",
        "Venkatagiri",
        "Vidavalur"
    ],

    Guntur: [
        "Tenali",
        "Bapatla",
        "Mangalagiri"
    ],

    Tirupati: [
        "Renigunta",
        "Puttur",
        "Srikalahasti"
    ]

};

// ---------- APP STATE ----------

let appState = {

    user: null,

    selectedAmount: 200,

    records:
    JSON.parse(
        localStorage.getItem('aptf_records')
    ) || []

};

// ---------- NAVIGATION ----------

function navigateTo(pageId) {

    const loader =
    document.getElementById('loader');

    loader.style.display = 'flex';

    setTimeout(() => {

        document
        .querySelectorAll('.page')
        .forEach(page => {

            page.classList.remove('active');

        });

        document
        .getElementById(pageId)
        .classList.add('active');

        loader.style.display = 'none';

        window.scrollTo(0,0);

    },400);

}

// ---------- TEACHER LOGIN ----------

function handleSendOTP() {

    const phone =
    document.getElementById('teacherPhone')
    .value;

    if(phone.length !== 10){

        alert(
            "Please enter valid mobile number"
        );

        return;

    }

    document
    .getElementById('phoneStep')
    .classList.add('hidden');

    document
    .getElementById('otpStep')
    .classList.remove('hidden');

}

// ---------- VERIFY OTP ----------

function handleVerifyOTP() {

    const otp =
    document.getElementById('teacherOTP')
    .value;

    if(otp === "123456"){

        navigateTo('teacherDashboard');

    }else{

        alert(
            "Invalid OTP. Use 123456"
        );

    }

}

// ---------- ADMIN LOGIN ----------

function handleAdminLogin() {

    const id =
    document.getElementById('adminId')
    .value;

    const pass =
    document.getElementById('adminPass')
    .value;

    if(
        id === "admin"
        &&
        pass === "admin123"
    ){

        renderAdminDashboard();

        navigateTo('adminDashboard');

    }else{

        alert(
            "Invalid Admin Credentials"
        );

    }

}

// ---------- LOGOUT ----------

function handleLogout() {

    if(
        confirm("Are you sure to logout?")
    ){

        navigateTo('landingPage');

    }

}

// ---------- POPULATE MANDALS ----------

function populateMandals() {

    const district =
    document.getElementById('districtSelect')
    .value;

    const mandalSelect =
    document.getElementById('mandalSelect');

    mandalSelect.innerHTML =
    `<option value="">
        Select Mandal
    </option>`;

    if(district){

        mandalSelect.disabled = false;

        MANDALS[district]
        .forEach(mandal => {

            let option =
            document.createElement('option');

            option.value = mandal;

            option.textContent = mandal;

            mandalSelect.appendChild(option);

        });

    }else{

        mandalSelect.disabled = true;

    }

    updateProgress();

}

// ---------- UPDATE PROGRESS ----------

function updateProgress() {

    let filled = 0;

    if(
        document
        .getElementById('profileName')
        .value.trim() !== ""
    ){

        filled++;

    }

    if(
        document
        .getElementById('districtSelect')
        .value.trim() !== ""
    ){

        filled++;

    }

    if(
        document
        .getElementById('mandalSelect')
        .value.trim() !== ""
    ){

        filled++;

    }

    if(
        document
        .getElementById('schoolInput')
        .value.trim() !== ""
    ){

        filled++;

    }

    const percent =
    (filled / 4) * 100;

    document
    .getElementById('progressFill')
    .style.width =
    percent + "%";

    document
    .getElementById('progressText')
    .innerText =
    `${filled}/4 Completed`;

    document
    .getElementById('saveProfileBtn')
    .disabled =
    filled < 4;

}

// ---------- FIELD LISTENERS ----------

document
.getElementById('profileName')
.addEventListener(
    'input',
    updateProgress
);

document
.getElementById('districtSelect')
.addEventListener(
    'change',
    updateProgress
);

document
.getElementById('mandalSelect')
.addEventListener(
    'change',
    updateProgress
);

document
.getElementById('schoolInput')
.addEventListener(
    'input',
    updateProgress
);

// ---------- SAVE PROFILE ----------

function handleSaveProfile() {

    const name =
    document.getElementById('profileName')
    .value;

    const mandal =
    document.getElementById('mandalSelect')
    .value;

    document
    .getElementById('displayTeacherName')
    .innerText = name;

    document
    .getElementById('displayMandal')
    .innerText = mandal;

    document
    .getElementById('profileInitial')
    .innerText =
    name.charAt(0).toUpperCase();

    document
    .getElementById('welfareCard')
    .classList.remove('hidden');

    alert(
        "Profile Saved Successfully"
    );

}

// ---------- AMOUNT SELECTION ----------

document
.querySelectorAll('.amt-pill')
.forEach(button => {

    button.addEventListener(
        'click',
        function(){

            document
            .querySelectorAll('.amt-pill')
            .forEach(btn => {

                btn.classList.remove(
                    'active'
                );

            });

            this.classList.add(
                'active'
            );

            if(
                this.id ===
                'customTrigger'
            ){

                document
                .getElementById(
                    'customAmount'
                )
                .classList.remove(
                    'hidden'
                );

                appState.selectedAmount = 0;

            }else{

                document
                .getElementById(
                    'customAmount'
                )
                .classList.add(
                    'hidden'
                );

                appState.selectedAmount =
                parseInt(
                    this.dataset.amt
                );

            }

        }
    );

});

// ---------- SHOW UPI ----------

function showUPIDetails() {

    const customAmount =
    document.getElementById(
        'customAmount'
    ).value;

    const finalAmount =
    appState.selectedAmount
    ||
    parseInt(customAmount);

    if(
        !finalAmount
        ||
        finalAmount <= 0
    ){

        alert("Enter valid amount");

        return;

    }

    document
    .getElementById('finalAmt')
    .innerText =
    finalAmount;

    document
    .getElementById('upiInfo')
    .classList.remove('hidden');

}

// ---------- PROCESS PAYMENT ----------

function processPayment() {

    const amount =
    document
    .getElementById('finalAmt')
    .innerText;

    const newRecord = {

        name:
        document
        .getElementById('profileName')
        .value,

        phone:
        document
        .getElementById('teacherPhone')
        .value,

        district:
        document
        .getElementById('districtSelect')
        .value,

        mandal:
        document
        .getElementById('mandalSelect')
        .value,

        school:
        document
        .getElementById('schoolInput')
        .value,

        amount: amount,

        date:
        new Date()
        .toLocaleDateString()

    };

    appState.records.push(
        newRecord
    );

    localStorage.setItem(
        'aptf_records',
        JSON.stringify(
            appState.records
        )
    );

    alert(
        `Payment Successful\n₹${amount} received`
    );

    navigateTo(
        'landingPage'
    );

}

// ---------- ADMIN DASHBOARD ----------

function renderAdminDashboard() {

    const recordList =
    document.getElementById(
        'recordList'
    );

    const totalCash =
    document.getElementById(
        'totalCash'
    );

    const totalMembers =
    document.getElementById(
        'totalMembers'
    );

    if(
        appState.records.length === 0
    ){

        recordList.innerHTML = `
        <p style="
        text-align:center;
        padding:20px;
        color:#64748b;
        ">
        No records available
        </p>
        `;

        totalCash.innerText = "₹0";
        totalMembers.innerText = "0";

        return;

    }

    let total = 0;

    recordList.innerHTML =
    appState.records.map(record => {

        total += parseInt(
            record.amount
        );

        return `

        <div class="record-item">

            <div style="
            display:flex;
            justify-content:space-between;
            align-items:flex-start;
            ">

                <div>

                    <h4 style="
                    font-weight:700;
                    ">
                    ${record.name}
                    </h4>

                    <small style="
                    color:#64748b;
                    ">
                    ${record.mandal}
                    •
                    ${record.date}
                    </small>

                    <p>
                    Phone:
                    ${record.phone}
                    </p>

                    <p>
                    School:
                    ${record.school}
                    </p>

                </div>

                <div style="
                text-align:right;
                ">

                    <span style="
                    color:green;
                    font-weight:700;
                    ">

                    ₹${record.amount}

                    </span>

                </div>

            </div>

        </div>

        `;

    }).join("");

    totalCash.innerText =
    `₹${total}`;

    totalMembers.innerText =
    appState.records.length;

}

// ---------- INITIALIZE ----------

window.onload = () => {

    document
    .getElementById('loader')
    .style.display = 'none';

};