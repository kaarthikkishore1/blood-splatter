document.querySelector(".analyze-btn").addEventListener("click", function(){

    const checks = document.querySelectorAll(".check-item input");
    const preview = document.querySelector(".analysis-preview");

    let risk = false;

    checks.forEach((c, index) => {
        if(index >= 2 && c.checked){
            risk = true;
        }
    });

    if(risk){
        preview.innerHTML = `
            <div style="color:#ff4d4d;">
                <h2>Not Eligible ❌</h2>
                <p>One or more risk conditions detected.</p>
            </div>
        `;
    } else {
        preview.innerHTML = `
            <div style="color:#00ff88;">
                <h2>Eligible ✅</h2>
                <p>No major risk conditions detected.</p>
            </div>
        `;
    }

});
