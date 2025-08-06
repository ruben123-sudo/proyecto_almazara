function initMap() {
    const mapOptions = {
        center: { lat: 37.9922, lng: -3.4689 }, // Coordenadas de Baeza
        zoom: 15,
        styles: [
            {
                featureType: "all",
                elementType: "geometry",
                stylers: [{ color: "#a8e6a3" }] // Fondo verde claro
            },
            {
                featureType: "road",
                elementType: "geometry",
                stylers: [{ color: "#5a7d5a" }] // Carreteras en verde oscuro
            },
            {
                featureType: "water",
                elementType: "geometry",
                stylers: [{ color: "#78c7c7" }] // Agua en azul verdoso
            },
            {
                featureType: "poi",
                elementType: "geometry",
                stylers: [{ color: "#8ecf78" }] // Lugares de interés en verde más oscuro
            },
            {
                featureType: "landscape",
                elementType: "geometry",
                stylers: [{ color: "#a8e6a3" }] // Paisaje verde claro
            },
            {
                featureType: "administrative",
                elementType: "labels.text.fill",
                stylers: [{ color: "#2c5e2c" }] // Etiquetas en verde oscuro
            }
        ]
    };

    const map = new google.maps.Map(document.getElementById("map"), mapOptions);
}

window.initMap = initMap;