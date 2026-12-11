
//=============== changeMode changeMode changeMode =================//
//=============== changeMode changeMode changeMode =================//

const changeMode = document.querySelector('#converter-tabs');
const lengthModeButton = document.querySelector("#length-mode");
const areaModeButton = document.querySelector("#area-mode");


        let currentMode = "length";

        lengthModeButton.style.backgroundColor = "#14263E";
        lengthModeButton.style.color = "#F3F6FB";

        areaModeButton.style.backgroundColor = null;
        areaModeButton.style.color = null;


changeMode.addEventListener("click", function (event) {

    const lengthFromField = document.querySelector("#length-from-field");
    const areaFromField = document.querySelector("#area-from-field");

    const lengthToField = document.querySelector("#length-to-field");
    const areaToField = document.querySelector("#area-to-field");


    if (event.target.dataset.mode === "length") {

        currentMode = event.target.dataset.mode;

        lengthModeButton.style.backgroundColor = "#14263E";
        lengthModeButton.style.color = "#F3F6FB";

        areaModeButton.style.backgroundColor = null;
        areaModeButton.style.color = null;

        lengthFromField.hidden = false;
        areaFromField.hidden = true;

        lengthToField.hidden = false;
        areaToField.hidden = true;

    }

    else if (event.target.dataset.mode === "area") {

        currentMode = event.target.dataset.mode;

        lengthModeButton.style.backgroundColor = null;
        lengthModeButton.style.color = null;

        areaModeButton.style.backgroundColor = "#14263E";
        areaModeButton.style.color = "#F3F6FB";

        lengthFromField.hidden = true;
        areaFromField.hidden = false;

        lengthToField.hidden = true;
        areaToField.hidden = false;

    }

});

//===================== Converter Converter Converter ===================//
//===================== Converter Converter Converter ===================//

const length = {
    mm: 0.001,
    cm: 0.01,
    m: 1,
    km: 1000,
    ft: 0.3048,
    in: 0.0254,
    mi: 1609.344
};


const area = {
    m2: 1,
    km2: 1000000,
    ha: 10000,
    acre: 4046.8564224,
    ft2: 0.09290304
};

function convert (value, fromUnit, toUnit, unit) {

    const firstStep = value * unit[fromUnit];

    const result = firstStep / unit[toUnit];

    return value + " " + fromUnit + " = " + result + " " + toUnit;
}

console.log(convert (500, "m", "km", length));




const form = document.querySelector("#converter-form");


form.addEventListener("submit", function(event) {

    event.preventDefault();

    let result;

    const value = document.querySelector("#measurement-value").value;

    const lengthFromUnit = document.querySelector("#length-from-unit").value;
    const lengthToUnit = document.querySelector("#length-to-unit").value;

    const areaFromUnit = document.querySelector("#area-from-unit").value;
    const areaToUnit = document.querySelector("#area-to-unit").value;

    if (currentMode === "length") {

       result = convert(
            Number(value),
            lengthFromUnit,
            lengthToUnit,
            length
        )

    }

    else if (currentMode === "area") {

          result = convert(
            Number(value),
            areaFromUnit,
            areaToUnit,
            area
        )
        
    }


    const conversionResult = document.querySelector("#conversion-result");

    conversionResult.textContent = result;

})















