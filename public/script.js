let editId = null;

/* Load Booking Data */

function loadBookings(){

    fetch("http://localhost:5000/bookings")

    .then((response) => response.json())

    .then((data) => {

        console.log(data);

        const tableBody =
        document.querySelector("#bookingTable tbody");

        tableBody.innerHTML = "";

        data.forEach((booking) => {

            tableBody.innerHTML += `

<tr>

    <td>${booking.booking_id}</td>

    <td>${booking.customer_name}</td>

    <td>${booking.phone}</td>

    <td>${booking.vendor_name}</td>

    <td>${booking.booking_date.split("T")[0]}</td>

    <td>${booking.details}</td>

    <td>

        <button onclick="updateBooking(${booking.booking_id})">

            Update

        </button>

        <button onclick="deleteBooking(${booking.booking_id})">

            Delete

        </button>

    </td>

</tr>

`;
        });
    })

    .catch((error) => {

        console.log(error);
    });
}

/* Load Existing Data */

loadBookings();

/* Booking Buttons */

/* Open Booking Form */

const buttons =
document.querySelectorAll(".card button");

buttons.forEach((button)=>{

    button.addEventListener("click", ()=>{

        editId = null;

        document.getElementById("bookingForm").reset();

        const vendor =
        button.parentElement.querySelector("h3").innerText;

        document.getElementById("vendor_name").value =
        vendor;

        document.getElementById("bookingModal").style.display =
        "flex";
    });
});

/* Close Form */

function closeForm(){

    document.getElementById("bookingModal").style.display =
    "none";
}


/* Booking Submit */

document.getElementById("bookingForm")

.addEventListener("submit", async(e)=>{

    e.preventDefault();

    const customer_name =
    document.getElementById("customer_name").value;

    const phone =
    document.getElementById("phone").value;

    const vendor_name =
    document.getElementById("vendor_name").value;

    const booking_date =
    document.getElementById("booking_date").value;

    const details =
    document.getElementById("details").value;

    let url = "/book-vendor";

    let method = "POST";

    if(editId){

        url = `/update-booking/${editId}`;

        method = "PUT";
    }

    const res = await fetch(url,{

        method:method,

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({

            customer_name,
            phone,
            vendor_name,
            booking_date,
            details
        })
    });

    const data =
    await res.json();

    alert(data.message);

    closeForm();

    loadBookings();
});



/* Delete Booking */

function deleteBooking(id){

    fetch(`/delete-booking/${id}`, {

        method:"DELETE"
    })

    .then(response => response.json())

    .then(data => {

        alert(data.message);

        loadBookings();
    })

    .catch(error => {

        console.log(error);

        alert("Delete Failed");
    });
}


function updateBooking(id){

    fetch("/bookings")

    .then(response => response.json())

    .then(data => {

        const booking =
        data.find(item => item.booking_id == id);

        editId = id;

        document.getElementById("customer_name").value =
        booking.customer_name;

        document.getElementById("phone").value =
        booking.phone;

        document.getElementById("booking_date").value =
        booking.booking_date.split("T")[0];

        document.getElementById("details").value =
        booking.details;

        document.getElementById("vendor_name").value =
        booking.vendor_name;

        document.getElementById("bookingModal").style.display =
        "flex";
    });
}