// <!-- map kka code h map box se paste h env se kuch value ko  chnge krke  -->

//  style:"mapbox://styles/mapbox/streets-v12",
 mapboxgl.accessToken = maptoken;
    const map = new mapboxgl.Map({
    
        container: "map", // container ID
       style:"mapbox://styles/mapbox/streets-v12",  //styel url
        center:listing.geometry.coordinates, // starting position [lng, lat]. 
        zoom: 9,// starting zoom
    });
 
    // some data came from marker of mapbox code paste and data write in ()are from listing varialble of show.js

    // console.log(listing.geomentry.coordinates);
    const marker = new mapboxgl.Marker({color:"red"})
        .setLngLat(listing.geometry.coordinates) //listing.geometry.coordinates
        .setPopup( new mapboxgl.Popup({offset: 25}) .setHTML(`<h4>${listing.description}</h4><p>Exact location provided after booking</p>`))
        .addTo(map);


        // another marker
        const marker2 = new mapboxgl.Marker({color:"red"})
        .setLngLat(listing.geometry.coordinates) //listing.geometry.coordinates
        .setPopup( new mapboxgl.Popup({offset: 25}) .setHTML(`<h4>${listing.description}</h4><p>Exact location provided after booking</p>`))
        .addTo(map);
