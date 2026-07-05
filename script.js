function showSizes() {

    let product = document.getElementById("product").value;
    let sizes = document.getElementById("sizes");

    switch(product) {

        case "soap":
            sizes.innerHTML = `
                <h3>MAOLA Liquid Soap Sizes</h3>

                <label><input type="radio" name="size"> 100ml</label><br>
                <label><input type="radio" name="size"> 250ml</label><br>
                <label><input type="radio" name="size"> 500ml</label><br>
                <label><input type="radio" name="size"> 1 Litre</label><br>
                <label><input type="radio" name="size"> 2.5 Litres</label><br>
                <label><input type="radio" name="size"> 5 Litres</label>
            `;
            break;

        case "izal":
            sizes.innerHTML = `
                <h3>MAOLA Izal Sizes</h3>

                <label><input type="radio" name="size"> 250ml</label><br>
                <label><input type="radio" name="size"> 500ml</label><br>
                <label><input type="radio" name="size"> 1 Litre</label><br>
                <label><input type="radio" name="size"> 2.5 Litres</label><br>
                <label><input type="radio" name="size"> 5 Litres</label>
            `;
            break;

        case "bleach":
            sizes.innerHTML = `
                <h3>MAOLA Bleach Sizes</h3>

                <label><input type="radio" name="size"> 500ml</label><br>
                <label><input type="radio" name="size"> 1 Litre</label><br>
                <label><input type="radio" name="size"> 2.5 Litres</label><br>
                <label><input type="radio" name="size"> 5 Litres</label>
            `;
            break;

        default:
            sizes.innerHTML = "";
    }
}