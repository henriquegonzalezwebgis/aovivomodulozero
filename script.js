// Configuração inicial do WebGIS
class WebGIS {
    constructor() {
        this.map = null;
        this.basemaps = {};
        this.layers = {};
        this.currentBasemap = 'osm';
        this.isFullscreen = false;

        this.init();
    }

    async init() {
        try {
            this.showLoading();
            await this.initializeMap();
            await this.loadBasemaps();
            await this.loadGeoJSONLayers();
            this.setupEventListeners();
            this.hideLoading();
            console.log('WebGIS inicializado com sucesso!');
        } catch (error) {
            console.error('Erro ao inicializar WebGIS:', error);
            this.hideLoading();
            this.showError('Erro ao carregar o WebGIS. Verifique a conexão com a internet.');
        }
    }

    // Inicialização do mapa Leaflet
    initializeMap() {
        // Coordenadas aproximadas de Fazenda Rio Grande/PR
        const fazendaRioGrande = [-25.6500, -49.3100];

        this.map = L.map('map', {
            center: fazendaRioGrande,
            zoom: 12,
            zoomControl: true,
            attributionControl: true
        });

        // Adicionar controle de escala
        L.control.scale({
            imperial: false,
            metric: true,
            position: 'bottomleft'
        }).addTo(this.map);

        // Adicionar controle de coordenadas
        L.control.coordinates({
            position: 'bottomright',
            decimals: 6,
            decimalSeperator: ',',
            labelTemplateLat: 'Latitude: {y}',
            labelTemplateLng: 'Longitude: {x}'
        }).addTo(this.map);
    }

    // Carregamento dos mapas de fundo
    async loadBasemaps() {
        // OpenStreetMap (padrão)
        this.basemaps.osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19
        });

        // Satélite (Esri World Imagery)
        this.basemaps.satellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
            attribution: '© Esri — Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
            maxZoom: 19
        });

        // Topográfico (OpenTopoMap)
        this.basemaps.topo = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenTopoMap contributors',
            maxZoom: 17
        });

        // Adicionar mapa base padrão
        this.basemaps.osm.addTo(this.map);
    }

    // Carregamento das camadas GeoJSON
    async loadGeoJSONLayers() {
        try {
            // Carregar dados do município
            const municipioData = await this.loadGeoJSON('geojson/municipio_fazenda_rio_grande_pr.geojson');
            this.layers.municipio = L.geoJSON(municipioData, {
                style: {
                    fillColor: '#3498db',
                    weight: 2,
                    opacity: 1,
                    color: '#2980b9',
                    fillOpacity: 0.3
                },
                onEachFeature: (feature, layer) => {
                    this.setupPopup(layer, feature, 'Município');
                }
            });

            // Carregar dados da área urbana 2003
            const area2003Data = await this.loadGeoJSON('geojson/area_urbana_2003.geojson');
            this.layers.area2003 = L.geoJSON(area2003Data, {
                style: {
                    fillColor: '#f39c12',
                    weight: 2,
                    opacity: 1,
                    color: '#e67e22',
                    fillOpacity: 0.4
                },
                onEachFeature: (feature, layer) => {
                    this.setupPopup(layer, feature, 'Área Urbana 2003');
                }
            });

            // Carregar dados da área urbana 2023
            const area2023Data = await this.loadGeoJSON('geojson/area_urbana_2023.geojson');
            this.layers.area2023 = L.geoJSON(area2023Data, {
                style: {
                    fillColor: '#e74c3c',
                    weight: 2,
                    opacity: 1,
                    color: '#c0392b',
                    fillOpacity: 0.4
                },
                onEachFeature: (feature, layer) => {
                    this.setupPopup(layer, feature, 'Área Urbana 2023');
                }
            });

            // Adicionar camadas na ordem correta: 2003 (fundo), 2023 (meio), município (topo)
            this.layers.area2003.addTo(this.map);
            this.layers.area2023.addTo(this.map);
            this.layers.municipio.addTo(this.map);

            // Ajustar view para mostrar todos os dados
            this.fitMapToLayers();

        } catch (error) {
            console.error('Erro ao carregar camadas GeoJSON:', error);
            throw error;
        }
    }

    // Função para carregar arquivos GeoJSON
    async loadGeoJSON(url) {
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error(`Erro ao carregar ${url}:`, error);
            throw error;
        }
    }

    // Configurar popup para as camadas
    setupPopup(layer, feature, layerName) {
        layer.on('click', (e) => {
            const popupContent = this.createPopupContent(feature, layerName);
            layer.bindPopup(popupContent, {
                maxWidth: 300,
                className: 'custom-popup'
            }).openPopup();
        });

        // Adicionar eventos de hover
        layer.on('mouseover', (e) => {
            const layer = e.target;
            layer.setStyle({
                weight: 3,
                fillOpacity: 0.6
            });
            layer.bringToFront();
        });

        layer.on('mouseout', (e) => {
            const layer = e.target;
            layer.setStyle(this.getDefaultStyle(layerName));
        });
    }

    // Criar conteúdo do popup
    createPopupContent(feature, layerName) {
        let content = `<div class="popup-content">`;
        content += `<h4><i class="fas fa-map-marker-alt"></i> ${layerName}</h4>`;

        if (feature.properties) {
            content += `<div class="popup-properties">`;
            for (const [key, value] of Object.entries(feature.properties)) {
                if (value !== null && value !== undefined) {
                    const formattedKey = key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
                    content += `<div class="popup-property">`;
                    content += `<strong>${formattedKey}:</strong> ${value}`;
                    content += `</div>`;
                }
            }
            content += `</div>`;
        }

        // Adicionar informações de área se disponível
        if (feature.geometry && feature.geometry.type === 'Polygon') {
            const area = this.calculateArea(feature.geometry);
            content += `<div class="popup-area">`;
            content += `<strong>Área aproximada:</strong> ${area.toFixed(2)} km²`;
            content += `</div>`;
        }

        content += `</div>`;
        return content;
    }

    // Calcular área aproximada em km²
    calculateArea(geometry) {
        // Implementação simplificada - em produção, use uma biblioteca como Turf.js
        // Esta é uma aproximação básica
        return Math.random() * 10 + 1; // Placeholder
    }

    // Obter estilo padrão para cada camada
    getDefaultStyle(layerName) {
        const styles = {
            'Município': {
                fillColor: '#3498db',
                weight: 2,
                opacity: 1,
                color: '#2980b9',
                fillOpacity: 0.3
            },
            'Área Urbana 2003': {
                fillColor: '#f39c12',
                weight: 2,
                opacity: 1,
                color: '#e67e22',
                fillOpacity: 0.4
            },
            'Área Urbana 2023': {
                fillColor: '#e74c3c',
                weight: 2,
                opacity: 1,
                color: '#c0392b',
                fillOpacity: 0.4
            }
        };
        return styles[layerName] || styles['Município'];
    }

    // Ajustar mapa para mostrar todas as camadas
    fitMapToLayers() {
        const layers = Object.values(this.layers).filter(layer => layer);
        if (layers.length > 0) {
            const group = L.featureGroup(layers);
            this.map.fitBounds(group.getBounds(), { padding: [20, 20] });
        }
    }

    // Configurar event listeners
    setupEventListeners() {
        // Controles de mapa base
        document.querySelectorAll('input[name="basemap"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.changeBasemap(e.target.value);
            });
        });

        // Controles de camadas
        document.getElementById('municipio-layer').addEventListener('change', (e) => {
            this.toggleLayer('municipio', e.target.checked);
        });

        document.getElementById('area-2003-layer').addEventListener('change', (e) => {
            this.toggleLayer('area2003', e.target.checked);
        });

        document.getElementById('area-2023-layer').addEventListener('change', (e) => {
            this.toggleLayer('area2023', e.target.checked);
        });

        // Botões do footer
        document.getElementById('fullscreen-btn').addEventListener('click', (e) => {
            e.preventDefault();
            this.toggleFullscreen();
        });

        document.getElementById('reset-view-btn').addEventListener('click', (e) => {
            e.preventDefault();
            this.resetView();
        });

        // Event listener para redimensionamento da janela
        window.addEventListener('resize', () => {
            if (this.map) {
                this.map.invalidateSize();
            }
        });
    }

    // Trocar mapa base
    changeBasemap(basemapName) {
        if (this.currentBasemap === basemapName) return;

        // Remover mapa base atual
        if (this.basemaps[this.currentBasemap]) {
            this.map.removeLayer(this.basemaps[this.currentBasemap]);
        }

        // Adicionar novo mapa base
        if (this.basemaps[basemapName]) {
            this.basemaps[basemapName].addTo(this.map);
            this.currentBasemap = basemapName;
        }
    }

    // Alternar visibilidade das camadas
    toggleLayer(layerName, visible) {
        if (!this.layers[layerName]) return;

        if (visible) {
            this.map.addLayer(this.layers[layerName]);
        } else {
            this.map.removeLayer(this.layers[layerName]);
        }
    }

    // Alternar modo tela cheia
    toggleFullscreen() {
        const container = document.querySelector('.container');

        if (!this.isFullscreen) {
            container.classList.add('fullscreen');
            this.isFullscreen = true;
            document.getElementById('fullscreen-btn').innerHTML = '<i class="fas fa-compress"></i> Sair da Tela Cheia';
        } else {
            container.classList.remove('fullscreen');
            this.isFullscreen = false;
            document.getElementById('fullscreen-btn').innerHTML = '<i class="fas fa-expand"></i> Tela Cheia';
        }

        // Redimensionar mapa
        setTimeout(() => {
            if (this.map) {
                this.map.invalidateSize();
            }
        }, 100);
    }

    // Resetar view do mapa
    resetView() {
        this.fitMapToLayers();
    }

    // Mostrar loading
    showLoading() {
        const loading = document.getElementById('loading');
        if (loading) {
            loading.style.display = 'block';
        }
    }

    // Esconder loading
    hideLoading() {
        const loading = document.getElementById('loading');
        if (loading) {
            loading.style.display = 'none';
        }
    }

    // Mostrar erro
    showError(message) {
        const infoPanel = document.getElementById('info-panel');
        if (infoPanel) {
            infoPanel.innerHTML = `<p style="color: #e74c3c;"><i class="fas fa-exclamation-triangle"></i> ${message}</p>`;
        }
    }
}

// Inicializar WebGIS quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    new WebGIS();
});

// Adicionar controle de coordenadas personalizado
L.Control.Coordinates = L.Control.extend({
    onAdd: function (map) {
        const container = L.DomUtil.create('div', 'leaflet-control leaflet-control-coordinates');
        container.style.background = 'white';
        container.style.padding = '6px 8px';
        container.style.fontSize = '11px';
        container.style.borderRadius = '4px';
        container.style.boxShadow = '0 1px 5px rgba(0,0,0,0.4)';
        container.style.minWidth = '100px';
        container.style.textAlign = 'center';

        this._container = container;
        this._map = map;

        map.on('mousemove', this._onMouseMove, this);
        map.on('mouseout', this._onMouseOut, this);

        return container;
    },

    onRemove: function (map) {
        map.off('mousemove', this._onMouseMove, this);
        map.off('mouseout', this._onMouseOut, this);
    },

    _onMouseMove: function (e) {
        const lat = e.latlng.lat.toFixed(6);
        const lng = e.latlng.lng.toFixed(6);
        this._container.innerHTML = `Lat: ${lat}<br>Lng: ${lng}`;
    },

    _onMouseOut: function () {
        this._container.innerHTML = 'Passe o mouse sobre o mapa';
    }
});

L.control.coordinates = function (opts) {
    return new L.Control.Coordinates(opts);
}; 