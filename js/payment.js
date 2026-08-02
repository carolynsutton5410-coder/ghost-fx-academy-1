// =========================================
// GHOST FX ACADEMY PAYMENT
// =========================================

const WEB_APP_URL =
"https://script.google.com/macros/s/AKfycbym8BxiJtYX7aRVz9k4aaal29lAoX7aHvPzpv402qrwMlwO7ibZFjpL89CkceznDhB2ug/exec";

const payButton = document.getElementById("payButton");

payButton.addEventListener("click", startPayment);

function startPayment() {

    const email = localStorage.getItem("studentEmail");

    if (!email) {
        alert("Student email not found. Please register first.");
        window.location.href = "register.html";
        return;
    }

    let handler = PaystackPop.setup({

        key: "pk_test_d98873e2113143a814588dc1c1ef381529566480",

        email: email,

        amount: 45000 * 100,

        currency: "NGN",

        callback: async function (response) {

            try {

                await fetch(WEB_APP_URL, {

                    method: "POST",

                    body: JSON.stringify({

                        action: "paymentSuccess",

                        data: {

                            email: email,

                            reference: response.reference,

                            amount: 45000

                        }

                    })

                });

            } catch (err) {

                console.log(err);

            }

            alert("Payment Successful!");

            window.location.href = "dashboard.html";

        },

        onClose: function () {

            alert("Transaction Cancelled.");

        }

    });

    handler.openIframe();

}