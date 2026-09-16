/**
 * THE COLOR ATELIER — PERSONAL COLOR VIEWER ENGINE
 * Inspired by Benjamin Moore Personal Color Viewer
 * Real-time room surface painting, swatch switching, sheen simulation, and spec export.
 */

const COLOR_DATABASE = {
  neutrals: [
    { name: 'Linen', hex: '#F3EFE7', lrv: 82, undertone: 'Warm Neutral', mood: 'Airy & Organic' },
    { name: 'Chalk Off-White', hex: '#FCFAF5', lrv: 88, undertone: 'Soft Alabaster', mood: 'Pristine & Timeless' },
    { name: 'Revere Pewter', hex: '#CCC4B6', lrv: 55, undertone: 'Warm Greige', mood: 'Subtle Sophistication' },
    { name: 'Pale Oak', hex: '#DFD9CE', lrv: 68, undertone: 'Cream Whisper', mood: 'Gentle Architectural' },
    { name: 'Swiss Coffee', hex: '#F1ECE1', lrv: 83, undertone: 'Velvety Ivory', mood: 'Warm Elegance' },
    { name: 'Edgecomb Gray', hex: '#D8D1C3', lrv: 63, undertone: 'Earthy Sand', mood: 'Cohesive Foundation' },
    { name: 'Dove Wing', hex: '#E7E2D7', lrv: 77, undertone: 'Silken Feather', mood: 'Modern Minimalist' },
    { name: 'Classic Gray', hex: '#E5E1D8', lrv: 74, undertone: 'Clean Mineral', mood: 'Bright Spatial Depth' }
  ],
  clays: [
    { name: 'Clay Terracotta', hex: '#B86F52', lrv: 28, undertone: 'Warm Oxide', mood: 'Artisanal & Grounded' },
    { name: "Potter's Earth", hex: '#8C4E37', lrv: 18, undertone: 'Deep Sienna', mood: 'Rich Mediterranean' },
    { name: 'Desert Mirage', hex: '#C9A88D', lrv: 45, undertone: 'Sun-Drenched Clay', mood: 'Calm Sanctuary' },
    { name: 'Warm Terracotta', hex: '#A45A3E', lrv: 22, undertone: 'Rustic Ochre', mood: 'Bold Heritage' },
    { name: 'Canyon Sunset', hex: '#D48666', lrv: 36, undertone: 'Vibrant Peach-Clay', mood: 'Inviting & Warm' },
    { name: 'Baked Adobe', hex: '#B46849', lrv: 25, undertone: 'Fired Clay', mood: 'Natural Adobe' },
    { name: 'Moroccan Spice', hex: '#974C37', lrv: 17, undertone: 'Exotic Cinnamon', mood: 'Dramatic Atmosphere' },
    { name: 'Rose Bisque', hex: '#D9B4A2', lrv: 52, undertone: 'Blush Sandstone', mood: 'Softly Textured' }
  ],
  botanicals: [
    { name: 'Moss Green', hex: '#777C67', lrv: 32, undertone: 'Organic Herb', mood: 'Serene Nature' },
    { name: 'Olive Branch', hex: '#5B6149', lrv: 21, undertone: 'Deep Forest Moss', mood: 'Refined European' },
    { name: 'Sage Whisper', hex: '#9AA089', lrv: 46, undertone: 'Muted Botanical', mood: 'Calming Balance' },
    { name: 'Deep Forest', hex: '#394236', lrv: 11, undertone: 'Evergreen Canopy', mood: 'Intimate & Moody' },
    { name: 'Eucalyptus Leaf', hex: '#86917E', lrv: 39, undertone: 'Silver Green', mood: 'Fresh & Restful' },
    { name: 'Spanish Olive', hex: '#6B7055', lrv: 26, undertone: 'Sunlit Meadow', mood: 'Warm Organic' },
    { name: 'High Park', hex: '#535F50', lrv: 19, undertone: 'Lush Pine', mood: 'Architectural Anchor' },
    { name: 'October Mist', hex: '#B4BCAC', lrv: 58, undertone: 'Morning Herb', mood: 'Gentle Illumination' }
  ],
  inks: [
    { name: 'Atelier Ink', hex: '#191919', lrv: 4, undertone: 'Deep Neutral Noir', mood: 'Haute Architectural' },
    { name: 'Kendall Charcoal', hex: '#4A4946', lrv: 14, undertone: 'Warm Slate', mood: 'Modern Contrast' },
    { name: 'Hale Navy', hex: '#323B44', lrv: 8, undertone: 'Classic Maritime', mood: 'Commanding Elegance' },
    { name: 'Iron Ore', hex: '#353535', lrv: 6, undertone: 'Velvety Carbon', mood: 'Sophisticated Edge' },
    { name: 'Cheating Heart', hex: '#3B3E42', lrv: 7, undertone: 'Smoky Espresso-Black', mood: 'Dramatic Focus' },
    { name: 'Shadow Gray', hex: '#2C2E33', lrv: 5, undertone: 'Obsidian Night', mood: 'Striking Accent' },
    { name: 'Wrought Iron', hex: '#3E4143', lrv: 9, undertone: 'Forged Metal', mood: 'Modern Industrial' },
    { name: 'Racoon Fur', hex: '#434547', lrv: 10, undertone: 'Charcoal Plum', mood: 'Velvety Luxury' }
  ]
};

const ROOM_PRESETS = {
  living: {
    name: 'Modern Living Salon',
    image: 'image/pcv_living_salon.jpg',
    defaultWall: COLOR_DATABASE.neutrals[0], // Linen
    defaultTrim: COLOR_DATABASE.neutrals[1], // Chalk
    defaultAccent: COLOR_DATABASE.botanicals[0], // Moss
    markers: [
      { id: 'wall', top: '40%', left: '30%', label: 'Main Wall' },
      { id: 'trim', top: '75%', left: '15%', label: 'Baseboard & Trim' },
      { id: 'accent', top: '35%', left: '72%', label: 'Accent Wall' }
    ]
  },
  kitchen: {
    name: 'Chef Kitchen & Island',
    image: 'image/pcv_kitchen.jpg',
    defaultWall: COLOR_DATABASE.neutrals[1], // Chalk
    defaultTrim: COLOR_DATABASE.neutrals[0], // Linen
    defaultAccent: COLOR_DATABASE.botanicals[1], // Olive Branch
    markers: [
      { id: 'wall', top: '30%', left: '45%', label: 'Backsplash Wall' },
      { id: 'trim', top: '80%', left: '25%', label: 'Island Trim' },
      { id: 'accent', top: '55%', left: '70%', label: 'Cabinetry' }
    ]
  },
  bedroom: {
    name: 'Primary Master Suite',
    image: 'image/pcv_master_suite.jpg',
    defaultWall: COLOR_DATABASE.neutrals[3], // Pale Oak
    defaultTrim: COLOR_DATABASE.neutrals[1], // Chalk
    defaultAccent: COLOR_DATABASE.clays[0], // Clay Terracotta
    markers: [
      { id: 'wall', top: '45%', left: '50%', label: 'Headboard Wall' },
      { id: 'trim', top: '85%', left: '80%', label: 'Window Casement' },
      { id: 'accent', top: '40%', left: '20%', label: 'Alcove Accent' }
    ]
  },
  exterior: {
    name: 'Architectural Residence Facade',
    image: 'image/pcv_exterior.jpg',
    defaultWall: COLOR_DATABASE.neutrals[0], // Linen
    defaultTrim: COLOR_DATABASE.inks[0], // Ink
    defaultAccent: COLOR_DATABASE.clays[0], // Clay
    markers: [
      { id: 'wall', top: '35%', left: '45%', label: 'Main Siding' },
      { id: 'trim', top: '65%', left: '35%', label: 'Trim & Fascia' },
      { id: 'accent', top: '70%', left: '60%', label: 'Front Entrance' }
    ]
  },
  dining: {
    name: 'Modern Dining Room',
    image: 'image/pcv_dining_room.jpg',
    defaultWall: COLOR_DATABASE.botanicals[0], // Moss
    defaultTrim: COLOR_DATABASE.neutrals[1], // Chalk
    defaultAccent: COLOR_DATABASE.inks[1], // Kendall Charcoal
    markers: [
      { id: 'wall', top: '40%', left: '35%', label: 'Wainscot Wall' },
      { id: 'trim', top: '70%', left: '20%', label: 'Moulding Detail' },
      { id: 'accent', top: '30%', left: '75%', label: 'Ceiling Coffer' }
    ]
  }
};

class PersonalColorViewer {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.currentRoomKey = 'living';
    this.activeSurface = 'wall'; // 'wall', 'trim', 'accent'
    this.activePalette = 'neutrals';
    this.currentFinish = 'Satin (25% Sheen)';

    this.selectedColors = {
      wall: ROOM_PRESETS.living.defaultWall,
      trim: ROOM_PRESETS.living.defaultTrim,
      accent: ROOM_PRESETS.living.defaultAccent
    };

    this.cacheDOM();
    this.bindEvents();
    this.renderRoom();
    this.renderSwatches();
    this.updateSpecs();
  }

  cacheDOM() {
    this.roomImg = this.container.querySelector('.viewer-room-img');
    this.wallLayer = this.container.querySelector('.viewer-tint-layer');
    this.accentLayer = this.container.querySelector('.viewer-accent-layer');
    this.sheenLayer = this.container.querySelector('.viewer-sheen-layer');
    this.markersContainer = this.container.querySelector('.viewer-markers-wrap');
    this.swatchGrid = this.container.querySelector('.swatch-grid');
    this.paletteSelect = this.container.querySelector('.palette-category-select');
    this.roomTabs = this.container.querySelectorAll('.room-tab-btn');
    this.surfaceBtns = this.container.querySelectorAll('.surface-btn');
    this.finishOptions = this.container.querySelectorAll('.finish-option');

    // Spec outputs
    this.wallSpecVal = this.container.querySelector('.wall-spec-val');
    this.trimSpecVal = this.container.querySelector('.trim-spec-val');
    this.accentSpecVal = this.container.querySelector('.accent-spec-val');
    this.finishSpecVal = this.container.querySelector('.finish-spec-val');
    this.lrvSpecVal = this.container.querySelector('.lrv-spec-val');
    this.undertoneSpecVal = this.container.querySelector('.undertone-spec-val');
    this.activeColorName = this.container.querySelector('.active-color-name');
    this.activeColorHex = this.container.querySelector('.active-color-hex');
    this.exportBtn = this.container.querySelector('.btn-export-palette');
  }

  bindEvents() {
    // Room tab switching
    this.roomTabs.forEach(tab => {
      tab.addEventListener('click', (e) => {
        const roomKey = e.currentTarget.dataset.room;
        if (roomKey && ROOM_PRESETS[roomKey]) {
          this.roomTabs.forEach(t => t.classList.remove('active'));
          e.currentTarget.classList.add('active');
          this.currentRoomKey = roomKey;
          this.selectedColors = {
            wall: ROOM_PRESETS[roomKey].defaultWall,
            trim: ROOM_PRESETS[roomKey].defaultTrim,
            accent: ROOM_PRESETS[roomKey].defaultAccent
          };
          this.renderRoom();
          this.updateSpecs();
        }
      });
    });

    // Surface button switching
    this.surfaceBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const surface = e.currentTarget.dataset.surface;
        if (surface) {
          this.surfaceBtns.forEach(b => b.classList.remove('active'));
          e.currentTarget.classList.add('active');
          this.activeSurface = surface;
          this.renderSwatches();
        }
      });
    });

    // Palette category dropdown
    if (this.paletteSelect) {
      this.paletteSelect.addEventListener('change', (e) => {
        this.activePalette = e.target.value;
        this.renderSwatches();
      });
    }

    // Finish options
    this.finishOptions.forEach(opt => {
      opt.addEventListener('click', (e) => {
        this.finishOptions.forEach(o => o.classList.remove('active'));
        e.currentTarget.classList.add('active');
        this.currentFinish = e.currentTarget.dataset.finish;
        const sheenOpacity = parseFloat(e.currentTarget.dataset.sheenOpacity || '0.15');
        if (this.sheenLayer) {
          this.sheenLayer.style.opacity = sheenOpacity;
        }
        this.updateSpecs();
      });
    });

    // Export / Save Palette to Estimate
    if (this.exportBtn) {
      this.exportBtn.addEventListener('click', () => {
        this.exportPaletteToEstimate();
      });
    }
  }

  renderRoom() {
    const room = ROOM_PRESETS[this.currentRoomKey];
    if (!room) return;

    if (this.roomImg) {
      this.roomImg.src = room.image;
    }

    // Render interactive markers on stage
    if (this.markersContainer) {
      this.markersContainer.innerHTML = '';
      room.markers.forEach(marker => {
        const markerEl = document.createElement('button');
        markerEl.className = `surface-marker ${this.activeSurface === marker.id ? 'active' : ''}`;
        markerEl.style.top = marker.top;
        markerEl.style.left = marker.left;
        markerEl.innerHTML = `
          <i data-lucide="plus" style="width:16px;height:16px;"></i>
          <span class="marker-label">${marker.label}</span>
        `;
        markerEl.addEventListener('click', () => {
          this.activeSurface = marker.id;
          this.surfaceBtns.forEach(b => {
            b.classList.toggle('active', b.dataset.surface === marker.id);
          });
          this.markersContainer.querySelectorAll('.surface-marker').forEach(m => m.classList.remove('active'));
          markerEl.classList.add('active');
          this.renderSwatches();
        });
        this.markersContainer.appendChild(markerEl);
      });

      if (window.lucide) window.lucide.createIcons();
    }

    this.applySurfaceColors();
  }

  renderSwatches() {
    if (!this.swatchGrid) return;
    this.swatchGrid.innerHTML = '';

    const colors = COLOR_DATABASE[this.activePalette] || COLOR_DATABASE.neutrals;
    const currentColor = this.selectedColors[this.activeSurface];

    colors.forEach(color => {
      const swatch = document.createElement('div');
      swatch.className = `color-swatch-item ${currentColor.hex === color.hex ? 'active' : ''}`;
      swatch.style.backgroundColor = color.hex;
      swatch.title = `${color.name} (${color.hex}) - LRV: ${color.lrv}`;

      swatch.addEventListener('click', () => {
        this.selectedColors[this.activeSurface] = color;
        this.swatchGrid.querySelectorAll('.color-swatch-item').forEach(s => s.classList.remove('active'));
        swatch.classList.add('active');
        this.applySurfaceColors();
        this.updateSpecs();
      });

      this.swatchGrid.appendChild(swatch);
    });
  }

  applySurfaceColors() {
    if (this.wallLayer) {
      this.wallLayer.style.backgroundColor = this.selectedColors.wall.hex;
    }
    if (this.accentLayer) {
      this.accentLayer.style.backgroundColor = this.selectedColors.accent.hex;
    }
  }

  updateSpecs() {
    const wallColor = this.selectedColors.wall;
    const trimColor = this.selectedColors.trim;
    const accentColor = this.selectedColors.accent;
    const activeColor = this.selectedColors[this.activeSurface];

    if (this.wallSpecVal) this.wallSpecVal.textContent = `${wallColor.name} (${wallColor.hex})`;
    if (this.trimSpecVal) this.trimSpecVal.textContent = `${trimColor.name} (${trimColor.hex})`;
    if (this.accentSpecVal) this.accentSpecVal.textContent = `${accentColor.name} (${accentColor.hex})`;
    if (this.finishSpecVal) this.finishSpecVal.textContent = this.currentFinish;
    if (this.lrvSpecVal) this.lrvSpecVal.textContent = `${activeColor.lrv}%`;
    if (this.undertoneSpecVal) this.undertoneSpecVal.textContent = `${activeColor.undertone} — ${activeColor.mood}`;
    if (this.activeColorName) this.activeColorName.textContent = activeColor.name;
    if (this.activeColorHex) this.activeColorHex.textContent = activeColor.hex;
  }

  exportPaletteToEstimate() {
    const paletteData = {
      room: ROOM_PRESETS[this.currentRoomKey].name,
      wall: this.selectedColors.wall.name + ' (' + this.selectedColors.wall.hex + ')',
      trim: this.selectedColors.trim.name + ' (' + this.selectedColors.trim.hex + ')',
      accent: this.selectedColors.accent.name + ' (' + this.selectedColors.accent.hex + ')',
      finish: this.currentFinish
    };

    localStorage.setItem('atelier_saved_palette', JSON.stringify(paletteData));
    
    // Redirect to contact page with prefilled query
    const params = new URLSearchParams({
      palette: `${paletteData.wall} / ${paletteData.trim} / ${paletteData.accent}`,
      room: paletteData.room
    });
    window.location.href = `contact.html?${params.toString()}`;
  }
}

// Instantiate on DOM load if container exists
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('personalColorViewer')) {
    window.atelierViewer = new PersonalColorViewer('personalColorViewer');
  }
});
