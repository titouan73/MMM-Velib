const NodeHelper = require('node_helper');
const request = require('request');

module.exports = NodeHelper.create({
  start: function() {
    console.log("Starting node_helper for: " + this.name);
  },

  socketNotificationReceived: function(notification, payload) {
    if (notification === 'GET_STATIONS') {
      this.getStations();
    }
  },

  getStations: function() {
    const url = 'https://velib-metropole-opendata.smovengo.cloud/opendata/Velib_Metropole/station_status.json';
    const self = this;

    request({ url: url, method: 'GET' }, function(error, response, body) {
      if (!error && response.statusCode === 200) {
        const data = JSON.parse(body);
        const stationsOfInterest = data.data.stations
          .filter(station => station.stationCode === '14019' || station.stationCode === '14018')
          .map(station => {
            // Extract mechanical and ebike counts
            const mechanicalBikes = station.num_bikes_available_types[0].mechanical;
            const ebikes = station.num_bikes_available_types[1].ebike;

            return {
              ...station,
              mechanicalBikes,
              ebikes
            };
          });

        console.log("Stations Data: ", JSON.stringify(stationsOfInterest, null, 2));
        self.sendSocketNotification('STATIONS_DATA', stationsOfInterest);
      } else {
        console.error("Error fetching station data: ", error);
      }
    });
  }
});
