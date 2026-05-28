window.onload = function() {
    let akt_rok = new Date().getFullYear();
    document.getElementById('rok').textContent = akt_rok;
}
document.getElementById("kontakt").onsubmit = function() {

    let kierunek = document.forms["kontakt"]["Kierunek"].value;

    if (kierunek == "Wybierz kierunek studiów z listy") {
        alert("Musisz wybrać kierunek studiów");
        return false;
    }

}
function sortTable(n) {
    let table, rows, switching, shouldSwitch, dir, switchCount, i, x, y;

    table = document.getElementById("KSAI");
    switching = true;
    switchCount = 0;
    dir = "asc";

    while (switching) {
        switching = false;
        rows = table.rows;

        for (i = 1; i < (rows.length - 2); i++) {
            shouldSwitch = false;

            x = rows[i].getElementsByTagName("td")[n];
            y = rows[i + 1].getElementsByTagName("td")[n];

            if (dir == "asc") {

                if (isNaN(x.innerHTML) || isNaN(y.innerHTML)) {

                    if (x.innerHTML.toLowerCase() > y.innerHTML.toLowerCase()) {
                        shouldSwitch = true;
                        break;
                    }

                } else {

                    if (Number(x.innerHTML) > Number(y.innerHTML)) {
                        shouldSwitch = true;
                        break;
                    }
                }

            } else if (dir == "desc") {

                if (isNaN(x.innerHTML) || isNaN(y.innerHTML)) {

                    if (x.innerHTML.toLowerCase() < y.innerHTML.toLowerCase()) {
                        shouldSwitch = true;
                        break;
                    }

                } else {

                    if (Number(x.innerHTML) < Number(y.innerHTML)) {
                        shouldSwitch = true;
                        break;
                    }
                }
            }
        }

        if (shouldSwitch) {
            rows[i].parentNode.insertBefore(rows[i + 1], rows[i]);
            switching = true;
            switchCount++;

        } else {

            if (switchCount == 0 && dir == "asc") {
                dir = "desc";
                switching = true;
            }
        }
    }
}