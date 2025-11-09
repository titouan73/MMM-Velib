Module.register("MMM-Velib", {
    defaults: {
      updateInterval: 5 * 60 * 1000, // 5 minutes
      stations: []
    },
  
    start: function() {
      this.sendSocketNotification('CONFIG', this.config);
      this.scheduleUpdate();
    },
  
    scheduleUpdate: function() {
      const self = this;
      setInterval(function() {
        self.updateStations();
      }, this.config.updateInterval);
    },
  
    updateStations: function() {
      this.sendSocketNotification('GET_STATIONS');
    },
  
    socketNotificationReceived: function(notification, payload) {
      if (notification === 'STATIONS_DATA') {
        this.config.stations = payload;
        this.updateDom();
      }
    },
  
    getDom: function() {
      const wrapper = document.createElement("div");
  
      this.config.stations.forEach(station => {
        const stationElement = document.createElement("div");
        stationElement.className = "station";
	    // Remplacement du code par le nom personnalisé
    let stationLabel = station.stationCode;
    if (station.stationCode === 14019) {
      stationLabel = "Sarette";
    } else if (station.stationCode === 14018) {
      stationLabel = "Porte d'Orléan";
    }  
        stationElement.innerHTML = `
          <div class="station-code">Station: ${station.stationLabel}</div>
          <div class="bike-info">
            <img src="${this.file('bicycle_elec.png')}" class="bike-icon" /> ${station.ebikes}
          </div>
          <div class="bike-info">
            <img src="${this.file('bicycle.png')}" class="bike-icon" /> ${station.mechanicalBikes}
          </div>
        `;
  
        wrapper.appendChild(stationElement);
      });
  
      return wrapper;
    },
  
    getStyles: function() {
      return ["MMM-Velib.css"];
    }
  });
  
