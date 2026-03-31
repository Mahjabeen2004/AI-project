let map, directionsService, directionsRenderer;

function initMap() {
    map = new google.maps.Map(document.getElementById("map"), {
        center: { lat: 11.8745, lng: 75.3704 }, // Kannur
        zoom: 7,
    });

    directionsService = new google.maps.DirectionsService();
    directionsRenderer = new google.maps.DirectionsRenderer();
    directionsRenderer.setMap(map);
}

function findRoute() {
    const start = document.getElementById("start").value;
    const end = document.getElementById("end").value;

    const request = {
        origin: start,
        destination: end,
        travelMode: "DRIVING",
    };

    directionsService.route(request, function (result, status) {
        if (status === "OK") {
            directionsRenderer.setDirections(result);

            // Call AI after route loads
            getAIRecommendation(start, end);
        } else {
            alert("Could not load route");
        }
    });
}

function getAIRecommendation(start, end) {
    const apiKey = "AIzaSyD-vWqRhdbKSE9NTKfXAB77S4fFCyNFFgA";

    fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${AIzaSyD-vWqRhdbKSE9NTKfXAB77S4fFCyNFFgA}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            contents: [{
                parts: [{
                    text: `Suggest best travel tips and route advice from ${start} to ${end}`
                }]
            }]
        })
    })
    .then(response => response.json())
    .then(data => {
        const text = data.candidates[0].content.parts[0].text;
        document.getElementById("ai-output").innerText = text;
    })
    .catch(error => {
        console.error(error);
        document.getElementById("ai-output").innerText = "Error getting AI response.";
    });
}