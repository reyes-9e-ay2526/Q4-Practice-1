function checkAge() {
    let age = document.getElementById("age").value;

    if (Number(age) >= 18) {
        document.getElementById("answer").innerHTML = "Status: You are eligible to vote.";
    } else {
        document.getElementById("answer").innerHTML = "Status: You are ineligible to vote.";
    }
}