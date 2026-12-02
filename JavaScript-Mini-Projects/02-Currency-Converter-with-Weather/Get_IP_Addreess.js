const url = 'https://api.ipify.org?format=json';
const ipUrl = 'http://ip-api.com/json/';

async function getIPAddress(path) {
    try {
        const response = await fetch(path);
        if (!response.ok) throw new Error('UNABLE TO FETCH DATA');
        const data = await response.json();
        const ipAddress = Object.values(data)[0];
        const finalUrl = ipUrl + ipAddress;
        getLocationDetails(finalUrl);
    } catch (error) {
        console.error(error);
    }
}

getIPAddress(url);

function getLocationDetails(fUrl) {
    fetch(fUrl)
    .then(res => res.json())
    .then(data => console.log(data))
    .catch(err => console.error(err));
}