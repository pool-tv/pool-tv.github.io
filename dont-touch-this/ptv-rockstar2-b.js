
  var Module = typeof Module !== 'undefined' ? Module : {};

  if (!Module['expectedDataFileDownloads']) Module['expectedDataFileDownloads'] = 0;
  Module['expectedDataFileDownloads']++;
  (() => {
    // Do not attempt to redownload the virtual filesystem data when in a pthread or a Wasm Worker context.
    var isPthread = typeof ENVIRONMENT_IS_PTHREAD !== 'undefined' && ENVIRONMENT_IS_PTHREAD;
    var isWasmWorker = typeof ENVIRONMENT_IS_WASM_WORKER !== 'undefined' && ENVIRONMENT_IS_WASM_WORKER;
    if (isPthread || isWasmWorker) return;
    var isNode = globalThis.process && globalThis.process.versions && globalThis.process.versions.node && globalThis.process.type != 'renderer';
    async function loadPackage(metadata) {

      var PACKAGE_PATH = '';
      if (typeof window === 'object') {
        PACKAGE_PATH = window['encodeURIComponent'](window.location.pathname.substring(0, window.location.pathname.lastIndexOf('/')) + '/');
      } else if (typeof process === 'undefined' && typeof location !== 'undefined') {
        // web worker
        PACKAGE_PATH = encodeURIComponent(location.pathname.substring(0, location.pathname.lastIndexOf('/')) + '/');
      }
      var PACKAGE_NAME = '/home/hatch/workspace/pool-tv-engine/build-web/bridge/ptv-rockstar2-b.data';
      var REMOTE_PACKAGE_BASE = 'ptv-rockstar2-b.data';
      var REMOTE_PACKAGE_NAME = Module['locateFile'] ? Module['locateFile'](REMOTE_PACKAGE_BASE, '') : REMOTE_PACKAGE_BASE;
      var REMOTE_PACKAGE_SIZE = metadata['remote_package_size'];

      async function fetchRemotePackage(packageName, packageSize) {
        if (isNode) {
          var contents = require('fs').readFileSync(packageName);
          return new Uint8Array(contents).buffer;
        }
        if (!Module['dataFileDownloads']) Module['dataFileDownloads'] = {};
        try {
          var response = await fetch(packageName);
        } catch (e) {
          throw new Error(`Network Error: ${packageName}`, {e});
        }
        if (!response.ok) {
          throw new Error(`${response.status}: ${response.url}`);
        }

        const chunks = [];
        const headers = response.headers;
        const total = Number(headers.get('Content-Length') || packageSize);
        let loaded = 0;

        Module['setStatus'] && Module['setStatus']('Downloading data...');
        const reader = response.body.getReader();

        while (1) {
          var {done, value} = await reader.read();
          if (done) break;
          chunks.push(value);
          loaded += value.length;
          Module['dataFileDownloads'][packageName] = {loaded, total};

          let totalLoaded = 0;
          let totalSize = 0;

          for (const download of Object.values(Module['dataFileDownloads'])) {
            totalLoaded += download.loaded;
            totalSize += download.total;
          }

          Module['setStatus'] && Module['setStatus'](`Downloading data... (${totalLoaded}/${totalSize})`);
        }

        const packageData = new Uint8Array(chunks.map((c) => c.length).reduce((a, b) => a + b, 0));
        let offset = 0;
        for (const chunk of chunks) {
          packageData.set(chunk, offset);
          offset += chunk.length;
        }
        return packageData.buffer;
      }

      var fetchPromise;
      var fetched = Module['getPreloadedPackage'] && Module['getPreloadedPackage'](REMOTE_PACKAGE_NAME, REMOTE_PACKAGE_SIZE);

      if (!fetched) {
        // Note that we don't use await here because we want to execute the
        // the rest of this function immediately.
        fetchPromise = fetchRemotePackage(REMOTE_PACKAGE_NAME, REMOTE_PACKAGE_SIZE);
      }

    async function runWithFS(Module) {

      function assert(check, msg) {
        if (!check) throw new Error(msg);
      }
Module['FS_createPath']("/", "assets", true, true);
Module['FS_createPath']("/assets", "rockstar2", true, true);
Module['FS_createPath']("/assets/rockstar2", "art", true, true);

      async function processPackageData(arrayBuffer) {
        assert(arrayBuffer, 'Loading data file failed.');
        assert(arrayBuffer.constructor.name === ArrayBuffer.name, 'bad input to processPackageData ' + arrayBuffer.constructor.name);
        var byteArray = new Uint8Array(arrayBuffer);
        var curr;
        // Reuse the bytearray from the XHR as the source for file reads.
          for (var file of metadata['files']) {
            var name = file['filename'];
            var data = byteArray.subarray(file['start'], file['end']);
            // canOwn this data in the filesystem, it is a slice into the heap that will never change
        Module['FS_createDataFile'](name, null, data, true, true, true);
          }
          Module['removeRunDependency']('datafile_/home/hatch/workspace/pool-tv-engine/build-web/bridge/ptv-rockstar2-b.data');
      }
      Module['addRunDependency']('datafile_/home/hatch/workspace/pool-tv-engine/build-web/bridge/ptv-rockstar2-b.data');

      if (!Module['preloadResults']) Module['preloadResults'] = {};

      Module['preloadResults'][PACKAGE_NAME] = {fromCache: false};
      if (!fetched) {
        fetched = await fetchPromise;
      }
      await processPackageData(fetched);

    }
    // Detect whether the module JS file has already been loaded.
    if (Module['FS_createPath']) {
      runWithFS(Module);
    } else {
      if (!Module['preRun']) Module['preRun'] = [];
      Module['preRun'].push(runWithFS); // FS is not initialized yet, wait for it
    }

    }
    loadPackage({"files": [{"filename": "/assets/rockstar2/art/fus_s2b_frosthowl.png", "start": 0, "end": 537687}, {"filename": "/assets/rockstar2/art/fus_s2b_hailfire.png", "start": 537687, "end": 1093776}, {"filename": "/assets/rockstar2/art/fus_s2b_hailtempest.png", "start": 1093776, "end": 1594106}, {"filename": "/assets/rockstar2/art/fus_s2b_hypercane.png", "start": 1594106, "end": 2113587}, {"filename": "/assets/rockstar2/art/fus_s2b_iceage.png", "start": 2113587, "end": 2649529}, {"filename": "/assets/rockstar2/art/fus_s2b_lagoon.png", "start": 2649529, "end": 3126452}, {"filename": "/assets/rockstar2/art/fus_s2b_maelstrom.png", "start": 3126452, "end": 3593205}, {"filename": "/assets/rockstar2/art/fus_s2b_meltlake.png", "start": 3593205, "end": 4103668}, {"filename": "/assets/rockstar2/art/fus_s2b_minesea.png", "start": 4103668, "end": 4568849}, {"filename": "/assets/rockstar2/art/fus_s2b_mistveil.png", "start": 4568849, "end": 5023128}, {"filename": "/assets/rockstar2/art/fus_s2b_moraine.png", "start": 5023128, "end": 5485482}, {"filename": "/assets/rockstar2/art/fus_s2b_muddevil.png", "start": 5485482, "end": 5945944}, {"filename": "/assets/rockstar2/art/fus_s2b_obsidian.png", "start": 5945944, "end": 6384799}, {"filename": "/assets/rockstar2/art/fus_s2b_overload.png", "start": 6384799, "end": 6973786}, {"filename": "/assets/rockstar2/art/fus_s2b_packice.png", "start": 6973786, "end": 7533372}, {"filename": "/assets/rockstar2/art/fus_s2b_permafrost.png", "start": 7533372, "end": 8022050}, {"filename": "/assets/rockstar2/art/fus_s2b_pyroclast.png", "start": 8022050, "end": 8500789}, {"filename": "/assets/rockstar2/art/fus_s2b_quakeburst.png", "start": 8500789, "end": 9095303}, {"filename": "/assets/rockstar2/art/fus_s2b_rimevent.png", "start": 9095303, "end": 9687988}, {"filename": "/assets/rockstar2/art/fus_s2b_sandspire.png", "start": 9687988, "end": 10214383}, {"filename": "/assets/rockstar2/art/fus_s2b_seethe.png", "start": 10214383, "end": 10772347}, {"filename": "/assets/rockstar2/art/fus_s2b_sleetstorm.png", "start": 10772347, "end": 11299749}, {"filename": "/assets/rockstar2/art/fus_s2b_steamgarden.png", "start": 11299749, "end": 11771356}, {"filename": "/assets/rockstar2/art/fus_s2b_steamtempest.png", "start": 11771356, "end": 12286162}, {"filename": "/assets/rockstar2/art/fus_s2b_steamveil.png", "start": 12286162, "end": 12704798}, {"filename": "/assets/rockstar2/art/fus_s2b_stonefrost.png", "start": 12704798, "end": 13274443}, {"filename": "/assets/rockstar2/art/fus_s2b_stormsurge.png", "start": 13274443, "end": 13778284}, {"filename": "/assets/rockstar2/art/fus_s2b_supercell.png", "start": 13778284, "end": 14308970}, {"filename": "/assets/rockstar2/art/fus_s2b_supervent.png", "start": 14308970, "end": 14859821}, {"filename": "/assets/rockstar2/art/fus_s2b_surge.png", "start": 14859821, "end": 15443409}, {"filename": "/assets/rockstar2/art/fus_s2b_thundersnow.png", "start": 15443409, "end": 15919980}, {"filename": "/assets/rockstar2/art/fus_s2b_twindevil.png", "start": 15919980, "end": 16442854}, {"filename": "/assets/rockstar2/art/fus_s2b_vapormine.png", "start": 16442854, "end": 16992100}, {"filename": "/assets/rockstar2/art/fus_s2b_verdant.png", "start": 16992100, "end": 17466098}, {"filename": "/assets/rockstar2/art/fus_s2b_waterspout.png", "start": 17466098, "end": 18027963}, {"filename": "/assets/rockstar2/art/fus_s2b_whiteflame.png", "start": 18027963, "end": 18511820}, {"filename": "/assets/rockstar2/art/fus_s2b_whiteout.png", "start": 18511820, "end": 18915707}, {"filename": "/assets/rockstar2/art/fus_s2b_wildfire.png", "start": 18915707, "end": 19412755}, {"filename": "/assets/rockstar2/art/fus_s2b_windscorch.png", "start": 19412755, "end": 19925030}, {"filename": "/assets/rockstar2/art/fus_s2b_winterdeep.png", "start": 19925030, "end": 20412552}, {"filename": "/assets/rockstar2/art/fus_s2b_winterhowl.png", "start": 20412552, "end": 20909977}, {"filename": "/assets/rockstar2/art/fus_shockburst.png", "start": 20909977, "end": 21480237}, {"filename": "/assets/rockstar2/art/fus_tidal.png", "start": 21480237, "end": 22023321}, {"filename": "/assets/rockstar2/art/fus_tundra.png", "start": 22023321, "end": 22517327}, {"filename": "/assets/rockstar2/art/glow_dot.png", "start": 22517327, "end": 22518954}, {"filename": "/assets/rockstar2/art/hud850_meter.png", "start": 22518954, "end": 22562104}, {"filename": "/assets/rockstar2/art/hud850_top.png", "start": 22562104, "end": 22641560}, {"filename": "/assets/rockstar2/art/hud854_meter01.png", "start": 22641560, "end": 22658126}, {"filename": "/assets/rockstar2/art/hud854_meter02.png", "start": 22658126, "end": 22679433}, {"filename": "/assets/rockstar2/art/hud854_meter03.png", "start": 22679433, "end": 22694353}, {"filename": "/assets/rockstar2/art/hud854_meter04.png", "start": 22694353, "end": 22715244}, {"filename": "/assets/rockstar2/art/hud854_meter05.png", "start": 22715244, "end": 22729729}, {"filename": "/assets/rockstar2/art/hud854_meter06.png", "start": 22729729, "end": 22742305}, {"filename": "/assets/rockstar2/art/hud854_meter07.png", "start": 22742305, "end": 22757295}, {"filename": "/assets/rockstar2/art/hud854_meter08.png", "start": 22757295, "end": 22769291}, {"filename": "/assets/rockstar2/art/hud854_meter09.png", "start": 22769291, "end": 22790668}, {"filename": "/assets/rockstar2/art/hud854_meter10.png", "start": 22790668, "end": 22842885}, {"filename": "/assets/rockstar2/art/hud854_meter11.png", "start": 22842885, "end": 22847588}, {"filename": "/assets/rockstar2/art/hud854_meter12.png", "start": 22847588, "end": 22853545}, {"filename": "/assets/rockstar2/art/hud854_top01.png", "start": 22853545, "end": 22885252}, {"filename": "/assets/rockstar2/art/hud854_top02.png", "start": 22885252, "end": 22927774}, {"filename": "/assets/rockstar2/art/hud854_top03.png", "start": 22927774, "end": 22969765}, {"filename": "/assets/rockstar2/art/hud854_top04.png", "start": 22969765, "end": 23019161}, {"filename": "/assets/rockstar2/art/hud854_top05.png", "start": 23019161, "end": 23054275}, {"filename": "/assets/rockstar2/art/hud854_top06.png", "start": 23054275, "end": 23086649}, {"filename": "/assets/rockstar2/art/hud854_top07.png", "start": 23086649, "end": 23123295}, {"filename": "/assets/rockstar2/art/hud854_top08.png", "start": 23123295, "end": 23148355}, {"filename": "/assets/rockstar2/art/hud854_top09.png", "start": 23148355, "end": 23193451}, {"filename": "/assets/rockstar2/art/hud854_top10.png", "start": 23193451, "end": 23271429}, {"filename": "/assets/rockstar2/art/hud854_top11.png", "start": 23271429, "end": 23316534}, {"filename": "/assets/rockstar2/art/hud854_top12.png", "start": 23316534, "end": 23332701}, {"filename": "/assets/rockstar2/art/icon846_00.png", "start": 23332701, "end": 23340485}, {"filename": "/assets/rockstar2/art/icon846_01.png", "start": 23340485, "end": 23354608}, {"filename": "/assets/rockstar2/art/icon846_02.png", "start": 23354608, "end": 23372258}, {"filename": "/assets/rockstar2/art/icon846_03.png", "start": 23372258, "end": 23381450}, {"filename": "/assets/rockstar2/art/icon846_04.png", "start": 23381450, "end": 23388857}, {"filename": "/assets/rockstar2/art/icon846_05.png", "start": 23388857, "end": 23405749}, {"filename": "/assets/rockstar2/art/icon846_06.png", "start": 23405749, "end": 23422036}, {"filename": "/assets/rockstar2/art/icon846_07.png", "start": 23422036, "end": 23442891}, {"filename": "/assets/rockstar2/art/icon846_08.png", "start": 23442891, "end": 23453749}, {"filename": "/assets/rockstar2/art/icon846_09.png", "start": 23453749, "end": 23463212}, {"filename": "/assets/rockstar2/art/icon846_10.png", "start": 23463212, "end": 23474333}, {"filename": "/assets/rockstar2/art/icon846_11.png", "start": 23474333, "end": 23483851}, {"filename": "/assets/rockstar2/art/icon846_12.png", "start": 23483851, "end": 23500633}, {"filename": "/assets/rockstar2/art/icon846_13.png", "start": 23500633, "end": 23515644}, {"filename": "/assets/rockstar2/art/icon846_14.png", "start": 23515644, "end": 23525339}, {"filename": "/assets/rockstar2/art/icon846_15.png", "start": 23525339, "end": 23541549}, {"filename": "/assets/rockstar2/art/junk_0.png", "start": 23541549, "end": 23560503}, {"filename": "/assets/rockstar2/art/junk_1.png", "start": 23560503, "end": 23572459}, {"filename": "/assets/rockstar2/art/junk_2.png", "start": 23572459, "end": 23593703}, {"filename": "/assets/rockstar2/art/junk_3.png", "start": 23593703, "end": 23604790}, {"filename": "/assets/rockstar2/art/mib_flasher.png", "start": 23604790, "end": 24150629}, {"filename": "/assets/rockstar2/art/mib_shades.png", "start": 24150629, "end": 24703097}, {"filename": "/assets/rockstar2/art/mom_sign874.png", "start": 24703097, "end": 29543297}, {"filename": "/assets/rockstar2/art/moon838.png", "start": 29543297, "end": 29650008}, {"filename": "/assets/rockstar2/art/moon_skin_1.png", "start": 29650008, "end": 29749883}, {"filename": "/assets/rockstar2/art/moon_skin_2.png", "start": 29749883, "end": 29840263}, {"filename": "/assets/rockstar2/art/moon_skin_3.png", "start": 29840263, "end": 29946228}, {"filename": "/assets/rockstar2/art/moon_skin_4.png", "start": 29946228, "end": 30061942}, {"filename": "/assets/rockstar2/art/nebula_0.png", "start": 30061942, "end": 30323434}, {"filename": "/assets/rockstar2/art/nebula_1.png", "start": 30323434, "end": 30579767}, {"filename": "/assets/rockstar2/art/nebula_2.png", "start": 30579767, "end": 30841844}, {"filename": "/assets/rockstar2/art/phoenix_fire.png", "start": 30841844, "end": 31782828}, {"filename": "/assets/rockstar2/art/phoenix_ice.png", "start": 31782828, "end": 32799277}, {"filename": "/assets/rockstar2/art/planet_desert.png", "start": 32799277, "end": 32923920}, {"filename": "/assets/rockstar2/art/planet_gas_0.png", "start": 32923920, "end": 33043756}, {"filename": "/assets/rockstar2/art/planet_gas_1.png", "start": 33043756, "end": 33168818}, {"filename": "/assets/rockstar2/art/planet_lava.png", "start": 33168818, "end": 33273984}, {"filename": "/assets/rockstar2/art/planet_life_0.png", "start": 33273984, "end": 33398058}, {"filename": "/assets/rockstar2/art/planet_life_1.png", "start": 33398058, "end": 33521624}, {"filename": "/assets/rockstar2/art/planet_life_2.png", "start": 33521624, "end": 33639828}, {"filename": "/assets/rockstar2/art/planet_ocean.png", "start": 33639828, "end": 33762295}, {"filename": "/assets/rockstar2/art/planet_rocky.png", "start": 33762295, "end": 33877012}, {"filename": "/assets/rockstar2/art/planet_small_0.png", "start": 33877012, "end": 34001270}, {"filename": "/assets/rockstar2/art/planet_small_1.png", "start": 34001270, "end": 34119217}, {"filename": "/assets/rockstar2/art/planet_small_2.png", "start": 34119217, "end": 34243372}, {"filename": "/assets/rockstar2/art/planet_small_3.png", "start": 34243372, "end": 34367333}, {"filename": "/assets/rockstar2/art/planet_small_4.png", "start": 34367333, "end": 34484528}, {"filename": "/assets/rockstar2/art/portal_purple.png", "start": 34484528, "end": 38703738}], "remote_package_size": 38703738});

  })();
