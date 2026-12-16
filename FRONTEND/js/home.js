/* =========================================================
   DORMIO — homepage script
   ========================================================= */
document.addEventListener('DOMContentLoaded', function(){

  /* Hero filter ticket -> redirect to properties.html with query params */
  var heroForm = document.getElementById('hero-filter');
  if(heroForm){
    heroForm.addEventListener('submit', function(e){
      e.preventDefault();
      var params = new URLSearchParams();
      var location = document.getElementById('hf-location').value;
      var type = document.getElementById('hf-type').value;
      var price = document.getElementById('hf-price').value;
      if(location) params.set('location', location);
      if(type) params.set('type', type);
      if(price) params.set('price', price);
      window.location.href = 'properties.html' + (params.toString() ? '?' + params.toString() : '');
    });
  }

  /* Load properties.json (with fallback), populate stats + latest grid */
  loadJSON('data/properties.json', 'properties').then(function(properties){
    var availableCount = properties.filter(function(p){ return p.available; }).length;
    var statAvailable = document.getElementById('stat-available');
    var statTotal = document.getElementById('stat-total');
    if(statAvailable) statAvailable.textContent = availableCount;
    if(statTotal) statTotal.textContent = properties.length;

    var latest = properties.slice().sort(function(a, b){
      return new Date(b.dateAdded) - new Date(a.dateAdded);
    }).slice(0, 3);

    var grid = document.getElementById('latest-grid');
    if(grid){
      grid.innerHTML = latest.length
        ? latest.map(propertyCardHTML).join('')
        : '<div class="empty-state">No rooms listed yet — check back soon.</div>';
    }
  });

});
