const form = document.querySelector('form');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const height = parseInt(document.querySelector('#height_id').value);
    const weight = parseInt(document.querySelector('#weight_id').value);
    const results = document.querySelector('#results');

    if (isNaN(height) || height <= 0) {
        results.innerHTML = `Please give a valid height`;
    } else if (isNaN(weight) || weight <= 0) {
        results.innerHTML = `Please give a valid weight`;
    } else {
        const bmi = parseFloat((weight / ((height * height) / 10000)).toFixed(2));

        let message = `<span>Your BMI is ${bmi}</span><br>`;

        // Nested if
        if (bmi >= 24.9) {
            message += `You are <b style="color:red">Overweight</b>`;
        } else {
            if (bmi >= 18.6 && bmi < 24.9) {
                message += `Your weight is <b style="color:green">Normal</b>`;
            } else {
                message += `You are <b style="color:orange">Underweight</b>`;
            }
        }

        results.innerHTML = message;
    }
});
