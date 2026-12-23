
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
      var PACKAGE_NAME = '/home/hatch/workspace/pool-tv-engine/build-web/bridge/ptv-rockstar2-c.data';
      var REMOTE_PACKAGE_BASE = 'ptv-rockstar2-c.data';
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
Module['FS_createPath']("/assets", "fonts", true, true);
Module['FS_createPath']("/assets", "rockstar2", true, true);
Module['FS_createPath']("/assets/rockstar2", "art", true, true);
Module['FS_createPath']("/assets/rockstar2", "sfx", true, true);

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
          Module['removeRunDependency']('datafile_/home/hatch/workspace/pool-tv-engine/build-web/bridge/ptv-rockstar2-c.data');
      }
      Module['addRunDependency']('datafile_/home/hatch/workspace/pool-tv-engine/build-web/bridge/ptv-rockstar2-c.data');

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
    loadPackage({"files": [{"filename": "/assets/fonts/Anton-Regular.ttf", "start": 0, "end": 170812}, {"filename": "/assets/fonts/PressStart2P.ttf", "start": 170812, "end": 289016}, {"filename": "/assets/rockstar2/art/puppy_blanket.png", "start": 289016, "end": 1867047}, {"filename": "/assets/rockstar2/art/puppy_dog.png", "start": 1867047, "end": 1919827}, {"filename": "/assets/rockstar2/art/puppy_guardian.png", "start": 1919827, "end": 3722284}, {"filename": "/assets/rockstar2/art/puppy_hat.png", "start": 3722284, "end": 5482348}, {"filename": "/assets/rockstar2/art/puppy_leap.png", "start": 5482348, "end": 7069117}, {"filename": "/assets/rockstar2/art/puppy_traveler.png", "start": 7069117, "end": 8478505}, {"filename": "/assets/rockstar2/art/rock_0.png", "start": 8478505, "end": 8585019}, {"filename": "/assets/rockstar2/art/rock_1.png", "start": 8585019, "end": 8691386}, {"filename": "/assets/rockstar2/art/rock_2.png", "start": 8691386, "end": 8771971}, {"filename": "/assets/rockstar2/art/rock_3.png", "start": 8771971, "end": 8879581}, {"filename": "/assets/rockstar2/art/rock_player.png", "start": 8879581, "end": 8963723}, {"filename": "/assets/rockstar2/art/rock_player_glow.png", "start": 8963723, "end": 9019503}, {"filename": "/assets/rockstar2/art/rock_vein_0.png", "start": 9019503, "end": 9153109}, {"filename": "/assets/rockstar2/art/rock_vein_1.png", "start": 9153109, "end": 9286849}, {"filename": "/assets/rockstar2/art/rock_vein_2.png", "start": 9286849, "end": 9420413}, {"filename": "/assets/rockstar2/art/rock_vein_3.png", "start": 9420413, "end": 9554151}, {"filename": "/assets/rockstar2/art/rock_vein_4.png", "start": 9554151, "end": 9687213}, {"filename": "/assets/rockstar2/art/rock_vein_5.png", "start": 9687213, "end": 9814155}, {"filename": "/assets/rockstar2/art/rock_vein_glow_0.png", "start": 9814155, "end": 9904548}, {"filename": "/assets/rockstar2/art/rock_vein_glow_1.png", "start": 9904548, "end": 9996346}, {"filename": "/assets/rockstar2/art/rock_vein_glow_2.png", "start": 9996346, "end": 10086776}, {"filename": "/assets/rockstar2/art/rock_vein_glow_3.png", "start": 10086776, "end": 10178480}, {"filename": "/assets/rockstar2/art/rock_vein_glow_4.png", "start": 10178480, "end": 10269899}, {"filename": "/assets/rockstar2/art/rock_vein_glow_5.png", "start": 10269899, "end": 10347041}, {"filename": "/assets/rockstar2/art/ship_xwing.png", "start": 10347041, "end": 10603293}, {"filename": "/assets/rockstar2/art/skin_ast_1.png", "start": 10603293, "end": 10700815}, {"filename": "/assets/rockstar2/art/skin_ast_10.png", "start": 10700815, "end": 10811128}, {"filename": "/assets/rockstar2/art/skin_ast_2.png", "start": 10811128, "end": 10906920}, {"filename": "/assets/rockstar2/art/skin_ast_3.png", "start": 10906920, "end": 11020250}, {"filename": "/assets/rockstar2/art/skin_ast_4.png", "start": 11020250, "end": 11134108}, {"filename": "/assets/rockstar2/art/skin_ast_5.png", "start": 11134108, "end": 11250606}, {"filename": "/assets/rockstar2/art/skin_ast_6.png", "start": 11250606, "end": 11368851}, {"filename": "/assets/rockstar2/art/skin_ast_7.png", "start": 11368851, "end": 11477293}, {"filename": "/assets/rockstar2/art/skin_ast_8.png", "start": 11477293, "end": 11576096}, {"filename": "/assets/rockstar2/art/skin_ast_9.png", "start": 11576096, "end": 11660103}, {"filename": "/assets/rockstar2/art/skin_pla_1.png", "start": 11660103, "end": 11750778}, {"filename": "/assets/rockstar2/art/skin_pla_10.png", "start": 11750778, "end": 11878569}, {"filename": "/assets/rockstar2/art/skin_pla_2.png", "start": 11878569, "end": 11996234}, {"filename": "/assets/rockstar2/art/skin_pla_3.png", "start": 11996234, "end": 12118217}, {"filename": "/assets/rockstar2/art/skin_pla_4.png", "start": 12118217, "end": 12236713}, {"filename": "/assets/rockstar2/art/skin_pla_5.png", "start": 12236713, "end": 12332644}, {"filename": "/assets/rockstar2/art/skin_pla_6.png", "start": 12332644, "end": 12446933}, {"filename": "/assets/rockstar2/art/skin_pla_7.png", "start": 12446933, "end": 12578790}, {"filename": "/assets/rockstar2/art/skin_pla_8.png", "start": 12578790, "end": 12711399}, {"filename": "/assets/rockstar2/art/skin_pla_9.png", "start": 12711399, "end": 12808523}, {"filename": "/assets/rockstar2/art/skin_ship_1.png", "start": 12808523, "end": 12840110}, {"filename": "/assets/rockstar2/art/skin_ship_2.png", "start": 12840110, "end": 12890537}, {"filename": "/assets/rockstar2/art/skin_ship_3.png", "start": 12890537, "end": 12958716}, {"filename": "/assets/rockstar2/art/skin_ship_4.png", "start": 12958716, "end": 13043944}, {"filename": "/assets/rockstar2/art/skin_ship_5.png", "start": 13043944, "end": 13104771}, {"filename": "/assets/rockstar2/art/star_large.png", "start": 13104771, "end": 13179504}, {"filename": "/assets/rockstar2/art/star_medium.png", "start": 13179504, "end": 13251796}, {"filename": "/assets/rockstar2/art/star_neutron.png", "start": 13251796, "end": 13329772}, {"filename": "/assets/rockstar2/art/star_small.png", "start": 13329772, "end": 13403028}, {"filename": "/assets/rockstar2/art/trav_0.png", "start": 13403028, "end": 13453261}, {"filename": "/assets/rockstar2/art/trav_1.png", "start": 13453261, "end": 13523413}, {"filename": "/assets/rockstar2/art/trav_2.png", "start": 13523413, "end": 13595981}, {"filename": "/assets/rockstar2/art/trav_3.png", "start": 13595981, "end": 13655364}, {"filename": "/assets/rockstar2/art/trav_4.png", "start": 13655364, "end": 13701853}, {"filename": "/assets/rockstar2/art/trav_5.png", "start": 13701853, "end": 13744961}, {"filename": "/assets/rockstar2/art/trav_6.png", "start": 13744961, "end": 13796137}, {"filename": "/assets/rockstar2/art/trav_7.png", "start": 13796137, "end": 13850312}, {"filename": "/assets/rockstar2/art/trav_8.png", "start": 13850312, "end": 13889892}, {"filename": "/assets/rockstar2/balance.txt", "start": 13889892, "end": 13898240}, {"filename": "/assets/rockstar2/bottle.png", "start": 13898240, "end": 13898742}, {"filename": "/assets/rockstar2/credits_dedication.png", "start": 13898742, "end": 14178065}, {"filename": "/assets/rockstar2/devourer.png", "start": 14178065, "end": 14694799}, {"filename": "/assets/rockstar2/portal.png", "start": 14694799, "end": 14696819}, {"filename": "/assets/rockstar2/rocket.png", "start": 14696819, "end": 14798275}, {"filename": "/assets/rockstar2/sfx/absorb.ogg", "start": 14798275, "end": 14806556}, {"filename": "/assets/rockstar2/sfx/bigboom.ogg", "start": 14806556, "end": 14865035}, {"filename": "/assets/rockstar2/sfx/capture.ogg", "start": 14865035, "end": 14870148}, {"filename": "/assets/rockstar2/sfx/cheer.ogg", "start": 14870148, "end": 14898496}, {"filename": "/assets/rockstar2/sfx/click.ogg", "start": 14898496, "end": 14902869}, {"filename": "/assets/rockstar2/sfx/crunch.ogg", "start": 14902869, "end": 14920053}, {"filename": "/assets/rockstar2/sfx/evolve.ogg", "start": 14920053, "end": 14929630}, {"filename": "/assets/rockstar2/sfx/explosion.ogg", "start": 14929630, "end": 14941514}, {"filename": "/assets/rockstar2/sfx/holeboom.ogg", "start": 14941514, "end": 14983436}, {"filename": "/assets/rockstar2/sfx/hurt.ogg", "start": 14983436, "end": 14991532}, {"filename": "/assets/rockstar2/sfx/merch.ogg", "start": 14991532, "end": 15000088}, {"filename": "/assets/rockstar2/sfx/mission.ogg", "start": 15000088, "end": 15007079}, {"filename": "/assets/rockstar2/sfx/record.ogg", "start": 15007079, "end": 15018526}, {"filename": "/assets/rockstar2/sfx/spacecrack.ogg", "start": 15018526, "end": 15026810}, {"filename": "/assets/rockstar2/sfx/thud.ogg", "start": 15026810, "end": 15033241}, {"filename": "/assets/rockstar2/sfx/warn.ogg", "start": 15033241, "end": 15038625}, {"filename": "/assets/rockstar2/sfx/whale.ogg", "start": 15038625, "end": 15059688}, {"filename": "/assets/rockstar2/sfx/whoosh.ogg", "start": 15059688, "end": 15071112}, {"filename": "/assets/rockstar2/sfx/wish.ogg", "start": 15071112, "end": 15082281}, {"filename": "/assets/rockstar2/sfx/worldhit.ogg", "start": 15082281, "end": 15091164}, {"filename": "/assets/rockstar2/sfx/zap.ogg", "start": 15091164, "end": 15095982}, {"filename": "/assets/rockstar2/station.png", "start": 15095982, "end": 15203784}, {"filename": "/assets/sting_card_static_a.png", "start": 15203784, "end": 16503825}, {"filename": "/assets/sting_card_static_b.png", "start": 16503825, "end": 17810442}, {"filename": "/assets/sting_droplet.png", "start": 17810442, "end": 17811541}, {"filename": "/assets/sting_emblem.png", "start": 17811541, "end": 18549572}, {"filename": "/assets/sting_tv_static_a.png", "start": 18549572, "end": 18615374}, {"filename": "/assets/sting_tv_static_b.png", "start": 18615374, "end": 18681209}], "remote_package_size": 18681209});

  })();
