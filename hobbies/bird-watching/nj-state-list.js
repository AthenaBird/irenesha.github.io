// New Jersey State List (NJ Bird Records Committee, njbrc.com), updated
// 7 September 2026: 509 species of natural origin, in NJBRC's taxonomic
// order. Species of uncertain provenance (PU) are not counted, matching
// NJBRC's own total. Families are assigned by genus. `keys` are normalized
// common/scientific names (incl. ABA/older spellings) used to match a
// logged sighting to its row.
export const NJ_STATE_LIST = [
	{ family: "Ducks, Geese, and Waterfowl", species: [
		{"name": "Black-bellied Whistling-Duck", "sci": "Dendrocygna autumnalis", "ex": false, "keys": ["blackbelliedwhistlingduck", "dendrocygnaautumnalis"]},
		{"name": "Fulvous Whistling-Duck", "sci": "Dendrocygna bicolor", "ex": false, "keys": ["dendrocygnabicolor", "fulvouswhistlingduck"]},
		{"name": "Snow Goose", "sci": "Anser caerulescens", "ex": false, "keys": ["ansercaerulescens", "bluegoose", "snowgoose"]},
		{"name": "Ross's Goose", "sci": "Anser rossii", "ex": false, "keys": ["anserrossii", "rosssgoose"]},
		{"name": "Greater White-fronted Goose", "sci": "Anser albifrons", "ex": false, "keys": ["anseralbifrons", "greaterwhitefrontedgoose"]},
		{"name": "Pink-footed Goose", "sci": "Anser brachyrhynchos", "ex": false, "keys": ["anserbrachyrhynchos", "anserbrachyrhynchus", "pinkfootedgoose"]},
		{"name": "Brant", "sci": "Branta bernicla", "ex": false, "keys": ["atlanticbrant", "brant", "brantabernicla"]},
		{"name": "Barnacle Goose", "sci": "Branta leucopsis", "ex": false, "keys": ["barnaclegoose", "brantaleucopsis"]},
		{"name": "Cackling Goose", "sci": "Branta hutchinsii", "ex": false, "keys": ["brantahutchinsii", "cacklinggoose"]},
		{"name": "Canada Goose", "sci": "Branta canadensis", "ex": false, "keys": ["brantacanadensis", "canadagoose"]},
		{"name": "Mute Swan", "sci": "Cygnus olor", "ex": false, "keys": ["cygnusolor", "muteswan"]},
		{"name": "Trumpeter Swan", "sci": "Cygnus buccinator", "ex": false, "keys": ["cygnusbuccinator", "trumpeterswan"]},
		{"name": "Tundra Swan", "sci": "Cygnus columbianus", "ex": false, "keys": ["cygnuscolumbianus", "tundraswan"]},
		{"name": "Wood Duck", "sci": "Aix sponsa", "ex": false, "keys": ["aixsponsa", "woodduck"]},
		{"name": "Garganey", "sci": "Spatula querquedula", "ex": false, "keys": ["garganey", "spatulaquerquedula"]},
		{"name": "Blue-winged Teal", "sci": "Spatula discors", "ex": false, "keys": ["bluewingedteal", "spatuladiscors"]},
		{"name": "Cinnamon Teal", "sci": "Spatula cyanoptera", "ex": false, "keys": ["cinnamonteal", "spatulacyanoptera"]},
		{"name": "Northern Shoveler", "sci": "Spatula clypeata", "ex": false, "keys": ["northernshoveler", "spatulaclypeata"]},
		{"name": "Gadwall", "sci": "Mareca strepera", "ex": false, "keys": ["gadwall", "marecastrepera"]},
		{"name": "Eurasian Wigeon", "sci": "Mareca penelope", "ex": false, "keys": ["eurasianwigeon", "marecapenelope"]},
		{"name": "American Wigeon", "sci": "Mareca americana", "ex": false, "keys": ["americanwigeon", "marecaamericana"]},
		{"name": "Mallard", "sci": "Anas platyrhynchos", "ex": false, "keys": ["anasplatyrhynchos", "mallard"]},
		{"name": "American Black Duck", "sci": "Anas rubripes", "ex": false, "keys": ["americanblackduck", "anasrubripes"]},
		{"name": "Northern Pintail", "sci": "Anas acuta", "ex": false, "keys": ["anasacuta", "northernpintail"]},
		{"name": "Green-winged Teal", "sci": "Anas crecca", "ex": false, "keys": ["anascrecca", "greenwingedteal"]},
		{"name": "Canvasback", "sci": "Aythya valisineria", "ex": false, "keys": ["aythyavalisineria", "canvasback"]},
		{"name": "Redhead", "sci": "Aythya americana", "ex": false, "keys": ["aythyaamericana", "redhead"]},
		{"name": "Ring-necked Duck", "sci": "Aythya collaris", "ex": false, "keys": ["aythyacollaris", "ringneckedduck"]},
		{"name": "Tufted Duck", "sci": "Aythya fuligula", "ex": false, "keys": ["aythyafuligula", "tuftedduck"]},
		{"name": "Greater Scaup", "sci": "Aythya marila", "ex": false, "keys": ["aythyamarila", "greaterscaup"]},
		{"name": "Lesser Scaup", "sci": "Aythya affinis", "ex": false, "keys": ["aythyaaffinis", "lesserscaup"]},
		{"name": "Labrador Duck", "sci": "Camptorhynchus labradorius", "ex": true, "keys": ["camptorhynchuslabradorius", "labradorduck"]},
		{"name": "King Eider", "sci": "Somateria spectabilis", "ex": false, "keys": ["kingeider", "somateriaspectabilis"]},
		{"name": "Common Eider", "sci": "Somateria mollissima", "ex": false, "keys": ["commoneider", "somateriamollissima"]},
		{"name": "Harlequin Duck", "sci": "Histrionicus histrionicus", "ex": false, "keys": ["harlequinduck", "histrionicushistrionicus"]},
		{"name": "Surf Scoter", "sci": "Melanitta perspicillata", "ex": false, "keys": ["melanittaperspicillata", "surfscoter"]},
		{"name": "White-winged Scoter", "sci": "Melanitta fusca", "ex": false, "keys": ["melanittadeglandi", "melanittafusca", "whitewingedscoter"]},
		{"name": "Black Scoter", "sci": "Melanitta americana", "ex": false, "keys": ["blackscoter", "melanittaamericana"]},
		{"name": "Long-tailed Duck", "sci": "Clangula hyemalis", "ex": false, "keys": ["clangulahyemalis", "longtailedduck"]},
		{"name": "Bufflehead", "sci": "Bucephala albeola", "ex": false, "keys": ["bucephalaalbeola", "bufflehead"]},
		{"name": "Common Goldeneye", "sci": "Bucephala clangula", "ex": false, "keys": ["bucephalaclangula", "commongoldeneye"]},
		{"name": "Barrow's Goldeneye", "sci": "Bucephala islandica", "ex": false, "keys": ["barrowsgoldeneye", "bucephalaislandica"]},
		{"name": "Hooded Merganser", "sci": "Lophodytes cucullatus", "ex": false, "keys": ["hoodedmerganser", "lophodytescucullatus"]},
		{"name": "Common Merganser", "sci": "Mergus merganser", "ex": false, "keys": ["commonmerganser", "mergusmerganser"]},
		{"name": "Red-breasted Merganser", "sci": "Mergus serrator", "ex": false, "keys": ["mergusserrator", "redbreastedmerganser"]},
		{"name": "Ruddy Duck", "sci": "Oxyura jamaicensis", "ex": false, "keys": ["oxyurajamaicensis", "ruddyduck"]}
	] },
	{ family: "New World Quail", species: [
		{"name": "Northern Bobwhite", "sci": "Colinus virginianus", "ex": false, "keys": ["colinusvirginianus", "northernbobwhite"]}
	] },
	{ family: "Pheasants, Grouse, and Allies", species: [
		{"name": "Wild Turkey", "sci": "Meleagris gallopavo", "ex": false, "keys": ["meleagrisgallopavo", "wildturkey"]},
		{"name": "Ruffed Grouse", "sci": "Bonasa umbellus", "ex": false, "keys": ["bonasaumbellus", "ruffedgrouse"]},
		{"name": "Greater Prairie-Chicken", "sci": "Tympanuchus cupido", "ex": true, "keys": ["greaterprairiechicken", "tympanuchuscupido"]},
		{"name": "Ring-necked Pheasant", "sci": "Phasianus colchicus", "ex": false, "keys": ["phasianuscolchicus", "ringneckedpheasant"]}
	] },
	{ family: "Grebes", species: [
		{"name": "Pied-billed Grebe", "sci": "Podilymbus podiceps", "ex": false, "keys": ["piedbilledgrebe", "podilymbuspodiceps"]},
		{"name": "Horned Grebe", "sci": "Podiceps auritus", "ex": false, "keys": ["hornedgrebe", "podicepsauritus"]},
		{"name": "Red-necked Grebe", "sci": "Podiceps grisegena", "ex": false, "keys": ["podicepsgrisegena", "redneckedgrebe"]},
		{"name": "Eared Grebe", "sci": "Podiceps nigricollis", "ex": false, "keys": ["earedgrebe", "podicepsnigricollis"]},
		{"name": "Western Grebe", "sci": "Aechmophorus occidentalis", "ex": false, "keys": ["aechmophorusoccidentalis", "westerngrebe"]}
	] },
	{ family: "Pigeons and Doves", species: [
		{"name": "Common Ground-Dove", "sci": "Columbina passerina", "ex": false, "keys": ["columbinapasserina", "commongrounddove"]},
		{"name": "White-winged Dove", "sci": "Zenaida asiatica", "ex": false, "keys": ["whitewingeddove", "zenaidaasiatica"]},
		{"name": "Mourning Dove", "sci": "Zenaida macroura", "ex": false, "keys": ["mourningdove", "zenaidamacroura"]},
		{"name": "Passenger Pigeon", "sci": "Ectopistes migratorius", "ex": true, "keys": ["ectopistesmigratorius", "passengerpigeon"]},
		{"name": "Band-tailed Pigeon", "sci": "Patagioenas fasciata", "ex": false, "keys": ["bandtailedpigeon", "patagioenasfasciata"]},
		{"name": "Eurasian Collared-Dove", "sci": "Streptopelia decaocto", "ex": false, "keys": ["eurasiancollareddove", "streptopeliadecaocto"]},
		{"name": "Rock Pigeon", "sci": "Columba livia", "ex": false, "keys": ["columbalivia", "rockdove", "rockpigeon"]}
	] },
	{ family: "Cuckoos", species: [
		{"name": "Groove-billed Ani", "sci": "Crotophaga sulcirostris", "ex": false, "keys": ["crotophagasulcirostris", "groovebilledani"]},
		{"name": "Yellow-billed Cuckoo", "sci": "Coccyzus americanus", "ex": false, "keys": ["coccyzusamericanus", "yellowbilledcuckoo"]},
		{"name": "Black-billed Cuckoo", "sci": "Coccyzus erythropthalmus", "ex": false, "keys": ["blackbilledcuckoo", "coccyzuserythropthalmus"]}
	] },
	{ family: "Nightjars", species: [
		{"name": "Lesser Nighthawk", "sci": "Chordeiles acutipennis", "ex": false, "keys": ["chordeilesacutipennis", "lessernighthawk"]},
		{"name": "Common Nighthawk", "sci": "Chordeiles minor", "ex": false, "keys": ["chordeilesminor", "commonnighthawk"]},
		{"name": "Chuck-will's-widow", "sci": "Antrostomus carolinensis", "ex": false, "keys": ["antrostomuscarolinensis", "chuckwillswidow"]},
		{"name": "Eastern Whip-poor-will", "sci": "Antrostomus vociferus", "ex": false, "keys": ["antrostomusvociferus", "easternwhippoorwill"]}
	] },
	{ family: "Swifts", species: [
		{"name": "Black Swift", "sci": "Cypseloides niger", "ex": false, "keys": ["blackswift", "cypseloidesniger"]},
		{"name": "Chimney Swift", "sci": "Chaetura pelagica", "ex": false, "keys": ["chaeturapelagica", "chimneyswift"]},
		{"name": "Common Swift", "sci": "Apus apus", "ex": false, "keys": ["apusapus", "commonswift"]}
	] },
	{ family: "Hummingbirds", species: [
		{"name": "Mexican Violetear", "sci": "Colibri thalassinus", "ex": false, "keys": ["colibrithalassinus", "mexicanvioletear"]},
		{"name": "Ruby-throated Hummingbird", "sci": "Archilochus colubris", "ex": false, "keys": ["archilochuscolubris", "rubythroatedhummingbird"]},
		{"name": "Black-chinned Hummingbird", "sci": "Archilochus alexandri", "ex": false, "keys": ["archilochusalexandri", "blackchinnedhummingbird"]},
		{"name": "Calliope Hummingbird", "sci": "Selasphorus calliope", "ex": false, "keys": ["calliopehummingbird", "selasphoruscalliope"]},
		{"name": "Rufous Hummingbird", "sci": "Selasphorus rufus", "ex": false, "keys": ["rufoushummingbird", "selasphorusrufus"]},
		{"name": "Allen's Hummingbird", "sci": "Selasphorus sasin", "ex": false, "keys": ["allenshummingbird", "selasphorussasin"]},
		{"name": "Broad-tailed Hummingbird", "sci": "Selasphorus platycerus", "ex": false, "keys": ["broadtailedhummingbird", "selasphorusplatycercus", "selasphorusplatycerus"]},
		{"name": "Broad-billed Hummingbird", "sci": "Cynanthus latirostris", "ex": false, "keys": ["broadbilledhummingbird", "cynanthuslatirostris"]}
	] },
	{ family: "Limpkin", species: [
		{"name": "Limpkin", "sci": "Aramus guarauna", "ex": false, "keys": ["aramusguarauna", "limpkin"]}
	] },
	{ family: "Cranes", species: [
		{"name": "Sandhill Crane", "sci": "Grus canadensis", "ex": false, "keys": ["antigonecanadensis", "gruscanadensis", "sandhillcrane"]}
	] },
	{ family: "Rails, Gallinules, and Coots", species: [
		{"name": "King Rail", "sci": "Rallus elegans", "ex": false, "keys": ["kingrail", "ralluselegans"]},
		{"name": "Clapper Rail", "sci": "Rallus longirostris", "ex": false, "keys": ["clapperrail", "ralluscrepitans", "ralluslongirostris"]},
		{"name": "Virginia Rail", "sci": "Rallus limicola", "ex": false, "keys": ["ralluslimicola", "virginiarail"]},
		{"name": "Corn Crake", "sci": "Crex crex", "ex": false, "keys": ["corncrake", "crexcrex"]},
		{"name": "Sora", "sci": "Porzana carolina", "ex": false, "keys": ["porzanacarolina", "sora"]},
		{"name": "Common Gallinule", "sci": "Gallinula galeata", "ex": false, "keys": ["commongallinule", "gallinulagaleata"]},
		{"name": "American Coot", "sci": "Fulica americana", "ex": false, "keys": ["americancoot", "fulicaamericana"]},
		{"name": "Purple Gallinule", "sci": "Porphyrio martinicus", "ex": false, "keys": ["porphyriomartinica", "porphyriomartinicus", "purplegallinule"]},
		{"name": "Yellow Rail", "sci": "Coturnicops noveboracensis", "ex": false, "keys": ["coturnicopsnoveboracensis", "yellowrail"]},
		{"name": "Black Rail", "sci": "Laterallus jamaicensis", "ex": false, "keys": ["blackrail", "laterallusjamaicensis"]}
	] },
	{ family: "Stilts and Avocets", species: [
		{"name": "Black-necked Stilt", "sci": "Himantopus mexicanus", "ex": false, "keys": ["blackneckedstilt", "himantopusmexicanus"]},
		{"name": "American Avocet", "sci": "Recurvirostra americana", "ex": false, "keys": ["americanavocet", "recurvirostraamericana"]}
	] },
	{ family: "Oystercatchers", species: [
		{"name": "American Oystercatcher", "sci": "Haematopus palliatus", "ex": false, "keys": ["americanoystercatcher", "haematopuspalliatus"]}
	] },
	{ family: "Plovers and Lapwings", species: [
		{"name": "Black-bellied Plover", "sci": "Pluvialis squatarola", "ex": false, "keys": ["blackbelliedplover", "pluvialissquatarola"]},
		{"name": "European Golden-Plover", "sci": "Pluvialis apricaria", "ex": false, "keys": ["europeangoldenplover", "pluvialisapricaria"]},
		{"name": "American Golden-Plover", "sci": "Pluvialis dominica", "ex": false, "keys": ["americangoldenplover", "pluvialisdominica"]},
		{"name": "Pacific Golden-Plover", "sci": "Pluvialis fulva", "ex": false, "keys": ["pacificgoldenplover", "pluvialisfulva"]},
		{"name": "Killdeer", "sci": "Charadrius vociferus", "ex": false, "keys": ["charadriusvociferus", "killdeer"]},
		{"name": "Semipalmated Plover", "sci": "Charadrius semipalmatus", "ex": false, "keys": ["charadriussemipalmatus", "semipalmatedplover"]},
		{"name": "Piping Plover", "sci": "Charadrius melodus", "ex": false, "keys": ["charadriusmelodus", "pipingplover"]},
		{"name": "Northern Lapwing", "sci": "Vanellus vanellus", "ex": false, "keys": ["northernlapwing", "vanellusvanellus"]},
		{"name": "Siberian Sand-Plover", "sci": "Anarhynchus mongolus", "ex": false, "keys": ["anarhynchusmongolus", "siberiansandplover"]},
		{"name": "Wilson's Plover", "sci": "Anarhynchus wilsonia", "ex": false, "keys": ["anarhynchuswilsonia", "wilsonsplover"]},
		{"name": "Mountain Plover", "sci": "Anarhynchus montanus", "ex": false, "keys": ["anarhynchusmontanus", "mountainplover"]}
	] },
	{ family: "Sandpipers and Allies", species: [
		{"name": "Upland Sandpiper", "sci": "Bartramia longicauda", "ex": false, "keys": ["bartramialongicauda", "uplandsandpiper"]},
		{"name": "Hudsonian Whimbrel", "sci": "Numenius hudsonicus", "ex": false, "keys": ["hudsonianwhimbrel", "numeniushudsonicus", "whimbrel"]},
		{"name": "Eurasian Whimbrel", "sci": "Numenius phaeopus", "ex": false, "keys": ["eurasianwhimbrel", "numeniusphaeopus"]},
		{"name": "Eskimo Curlew", "sci": "Numenius borealis", "ex": true, "keys": ["eskimocurlew", "numeniusborealis"]},
		{"name": "Long-billed Curlew", "sci": "Numenius americanus", "ex": false, "keys": ["longbilledcurlew", "numeniusamericanus"]},
		{"name": "Bar-tailed Godwit", "sci": "Limosa lapponica", "ex": false, "keys": ["bartailedgodwit", "limosalapponica"]},
		{"name": "Black-tailed Godwit", "sci": "Limosa limosa", "ex": false, "keys": ["blacktailedgodwit", "limosalimosa"]},
		{"name": "Hudsonian Godwit", "sci": "Limosa haemastica", "ex": false, "keys": ["hudsoniangodwit", "limosahaemastica"]},
		{"name": "Marbled Godwit", "sci": "Limosa fedoa", "ex": false, "keys": ["limosafedoa", "marbledgodwit"]},
		{"name": "Ruddy Turnstone", "sci": "Arenaria interpres", "ex": false, "keys": ["arenariainterpres", "ruddyturnstone"]},
		{"name": "Red Knot", "sci": "Calidris canutus", "ex": false, "keys": ["calidriscanutus", "redknot"]},
		{"name": "Ruff", "sci": "Calidris pugnax", "ex": false, "keys": ["calidrispugnax", "ruff"]},
		{"name": "Sharp-tailed Sandpiper", "sci": "Calidris acuminata", "ex": false, "keys": ["calidrisacuminata", "sharptailedsandpiper"]},
		{"name": "Stilt Sandpiper", "sci": "Calidris himantopus", "ex": false, "keys": ["calidrishimantopus", "stiltsandpiper"]},
		{"name": "Curlew Sandpiper", "sci": "Calidris ferruginea", "ex": false, "keys": ["calidrisferruginea", "curlewsandpiper"]},
		{"name": "Red-necked Stint", "sci": "Calidris ruficollis", "ex": false, "keys": ["calidrisruficollis", "redneckedstint"]},
		{"name": "Sanderling", "sci": "Calidris alba", "ex": false, "keys": ["calidrisalba", "sanderling"]},
		{"name": "Dunlin", "sci": "Calidris alpina", "ex": false, "keys": ["calidrisalpina", "dunlin"]},
		{"name": "Purple Sandpiper", "sci": "Calidris maritima", "ex": false, "keys": ["calidrismaritima", "purplesandpiper"]},
		{"name": "Baird's Sandpiper", "sci": "Calidris bairdii", "ex": false, "keys": ["bairdssandpiper", "calidrisbairdii"]},
		{"name": "Little Stint", "sci": "Calidris minuta", "ex": false, "keys": ["calidrisminuta", "littlestint"]},
		{"name": "Least Sandpiper", "sci": "Calidris minutilla", "ex": false, "keys": ["calidrisminutilla", "leastsandpiper"]},
		{"name": "White-rumped Sandpiper", "sci": "Calidris fuscicollis", "ex": false, "keys": ["calidrisfuscicollis", "whiterumpedsandpiper"]},
		{"name": "Buff-breasted Sandpiper", "sci": "Calidris subruficollis", "ex": false, "keys": ["buffbreastedsandpiper", "calidrissubruficollis"]},
		{"name": "Pectoral Sandpiper", "sci": "Calidris melanotos", "ex": false, "keys": ["calidrismelanotos", "pectoralsandpiper"]},
		{"name": "Semipalmated Sandpiper", "sci": "Calidris pusilla", "ex": false, "keys": ["calidrispusilla", "semipalmatedsandpiper"]},
		{"name": "Western Sandpiper", "sci": "Calidris mauri", "ex": false, "keys": ["calidrismauri", "westernsandpiper"]},
		{"name": "Short-billed Dowitcher", "sci": "Limnodromus griseus", "ex": false, "keys": ["limnodromusgriseus", "shortbilleddowitcher"]},
		{"name": "Long-billed Dowitcher", "sci": "Limnodromus scolopaceus", "ex": false, "keys": ["limnodromusscolopaceus", "longbilleddowitcher"]},
		{"name": "Eurasian Woodcock", "sci": "Scolopax rusticola", "ex": false, "keys": ["eurasianwoodcock", "scolopaxrusticola"]},
		{"name": "American Woodcock", "sci": "Scolopax minor", "ex": false, "keys": ["americanwoodcock", "scolopaxminor"]},
		{"name": "Wilson's Snipe", "sci": "Gallinago delicata", "ex": false, "keys": ["gallinagodelicata", "wilsonssnipe"]},
		{"name": "Spotted Sandpiper", "sci": "Actitis macularius", "ex": false, "keys": ["actitismacularius", "spottedsandpiper"]},
		{"name": "Solitary Sandpiper", "sci": "Tringa solitaria", "ex": false, "keys": ["solitarysandpiper", "tringasolitaria"]},
		{"name": "Lesser Yellowlegs", "sci": "Tringa flavipes", "ex": false, "keys": ["lesseryellowlegs", "tringaflavipes"]},
		{"name": "Willet", "sci": "Tringa semipalmata", "ex": false, "keys": ["tringasemipalmata", "willet"]},
		{"name": "Spotted Redshank", "sci": "Tringa erythropus", "ex": false, "keys": ["spottedredshank", "tringaerythropus"]},
		{"name": "Common Greenshank", "sci": "Tringa nebularia", "ex": false, "keys": ["commongreenshank", "tringanebularia"]},
		{"name": "Greater Yellowlegs", "sci": "Tringa melanoleuca", "ex": false, "keys": ["greateryellowlegs", "tringamelanoleuca"]},
		{"name": "Wood Sandpiper", "sci": "Tringa glareola", "ex": false, "keys": ["tringaglareola", "woodsandpiper"]},
		{"name": "Wilson's Phalarope", "sci": "Phalaropus tricolor", "ex": false, "keys": ["phalaropustricolor", "wilsonsphalarope"]},
		{"name": "Red-necked Phalarope", "sci": "Phalaropus lobatus", "ex": false, "keys": ["phalaropuslobatus", "redneckedphalarope"]},
		{"name": "Red Phalarope", "sci": "Phalaropus fulicarius", "ex": false, "keys": ["phalaropusfulicarius", "redphalarope"]}
	] },
	{ family: "Skuas and Jaegers", species: [
		{"name": "Great Skua", "sci": "Stercorarius skua", "ex": false, "keys": ["greatskua", "stercorariusskua"]},
		{"name": "South Polar Skua", "sci": "Stercorarius maccormicki", "ex": false, "keys": ["southpolarskua", "stercorariusmaccormicki"]},
		{"name": "Pomarine Jaeger", "sci": "Stercorarius pomarinus", "ex": false, "keys": ["pomarinejaeger", "stercorariuspomarinus"]},
		{"name": "Parasitic Jaeger", "sci": "Stercorarius parasiticus", "ex": false, "keys": ["parasiticjaeger", "stercorariusparasiticus"]},
		{"name": "Long-tailed Jaeger", "sci": "Stercorarius longicaudus", "ex": false, "keys": ["longtailedjaeger", "stercorariuslongicaudus"]}
	] },
	{ family: "Auks, Murres, and Puffins", species: [
		{"name": "Dovekie", "sci": "Alle alle", "ex": false, "keys": ["allealle", "dovekie"]},
		{"name": "Common Murre", "sci": "Uria aalge", "ex": false, "keys": ["commonmurre", "uriaaalge"]},
		{"name": "Thick-billed Murre", "sci": "Uria lomvia", "ex": false, "keys": ["thickbilledmurre", "urialomvia"]},
		{"name": "Razorbill", "sci": "Alca torda", "ex": false, "keys": ["alcatorda", "razorbill"]},
		{"name": "Black Guillemot", "sci": "Cepphus grylle", "ex": false, "keys": ["blackguillemot", "cepphusgrylle"]},
		{"name": "Long-billed Murrelet", "sci": "Brachyramphus perdix", "ex": false, "keys": ["brachyramphusperdix", "longbilledmurrelet"]},
		{"name": "Atlantic Puffin", "sci": "Fratercula arctica", "ex": false, "keys": ["atlanticpuffin", "fraterculaarctica"]}
	] },
	{ family: "Gulls, Terns, and Skimmers", species: [
		{"name": "Brown Noddy", "sci": "Anous stolidus", "ex": false, "keys": ["anousstolidus", "brownnoddy"]},
		{"name": "Sooty Tern", "sci": "Onychoprion fuscatus", "ex": false, "keys": ["onychoprionfuscatus", "sootytern"]},
		{"name": "Bridled Tern", "sci": "Onychoprion anaethetus", "ex": false, "keys": ["bridledtern", "onychoprionanaethetus"]},
		{"name": "Least Tern", "sci": "Sternula antillarum", "ex": false, "keys": ["leasttern", "sternulaantillarum"]},
		{"name": "Large-billed Tern", "sci": "Phaetusa simplex", "ex": false, "keys": ["largebilledtern", "phaetusasimplex"]},
		{"name": "Gull-billed Tern", "sci": "Gelochelidon nilotica", "ex": false, "keys": ["gelochelidonnilotica", "gullbilledtern"]},
		{"name": "Caspian Tern", "sci": "Hydroprogne caspia", "ex": false, "keys": ["caspiantern", "hydroprognecaspia"]},
		{"name": "Black Tern", "sci": "Chlidonias niger", "ex": false, "keys": ["blacktern", "chlidoniasniger"]},
		{"name": "White-winged Tern", "sci": "Chlidonias leucopterus", "ex": false, "keys": ["chlidoniasleucopterus", "whitewingedtern"]},
		{"name": "Whiskered Tern", "sci": "Chlidonias hybrida", "ex": false, "keys": ["chlidoniashybrida", "whiskeredtern"]},
		{"name": "Roseate Tern", "sci": "Sterna dougallii", "ex": false, "keys": ["roseatetern", "sternadougallii"]},
		{"name": "Common Tern", "sci": "Sterna hirundo", "ex": false, "keys": ["commontern", "sternahirundo"]},
		{"name": "Arctic Tern", "sci": "Sterna paradisaea", "ex": false, "keys": ["arctictern", "sternaparadisaea"]},
		{"name": "Forster's Tern", "sci": "Sterna forsteri", "ex": false, "keys": ["forsterstern", "sternaforsteri"]},
		{"name": "Royal Tern", "sci": "Thalasseus maximus", "ex": false, "keys": ["royaltern", "thalasseusmaximus"]},
		{"name": "Sandwich Tern", "sci": "Thalasseus sandvicensis", "ex": false, "keys": ["sandwichtern", "thalasseussandvicensis"]},
		{"name": "Elegant Tern", "sci": "Thalasseus elegans", "ex": false, "keys": ["eleganttern", "thalasseuselegans"]},
		{"name": "Black Skimmer", "sci": "Rynchops niger", "ex": false, "keys": ["blackskimmer", "rynchopsniger"]},
		{"name": "Black-legged Kittiwake", "sci": "Rissa tridactyla", "ex": false, "keys": ["blackleggedkittiwake", "rissatridactyla"]},
		{"name": "Ivory Gull", "sci": "Pagophila eburnea", "ex": false, "keys": ["ivorygull", "pagophilaeburnea"]},
		{"name": "Sabine's Gull", "sci": "Xema sabini", "ex": false, "keys": ["sabinesgull", "xemasabini"]},
		{"name": "Bonaparte's Gull", "sci": "Chroicocephalus philadelphia", "ex": false, "keys": ["bonapartesgull", "chroicocephalusphiladelphia"]},
		{"name": "Black-headed Gull", "sci": "Chroicocephalus ridibundus", "ex": false, "keys": ["blackheadedgull", "chroicocephalusridibundus"]},
		{"name": "Little Gull", "sci": "Hydrocoloeus minutus", "ex": false, "keys": ["hydrocoloeusminutus", "littlegull"]},
		{"name": "Ross's Gull", "sci": "Rhodostethia rosea", "ex": false, "keys": ["rhodostethiarosea", "rosssgull"]},
		{"name": "Laughing Gull", "sci": "Leucophaeus atricilla", "ex": false, "keys": ["laughinggull", "leucophaeusatricilla"]},
		{"name": "Franklin's Gull", "sci": "Leucophaeus pipixcan", "ex": false, "keys": ["franklinsgull", "leucophaeuspipixcan"]},
		{"name": "Black-tailed Gull", "sci": "Larus crassirostris", "ex": false, "keys": ["blacktailedgull", "laruscrassirostris"]},
		{"name": "Heermann's Gull", "sci": "Larus heermanni", "ex": false, "keys": ["heermannsgull", "larusheermanni"]},
		{"name": "Common Gull", "sci": "Larus canus", "ex": false, "keys": ["commongull", "laruscanus"]},
		{"name": "Short-billed Gull", "sci": "Larus brachyrhynchus", "ex": false, "keys": ["larusbrachyrhynchus", "shortbilledgull"]},
		{"name": "Ring-billed Gull", "sci": "Larus delawarensis", "ex": false, "keys": ["larusdelawarensis", "ringbilledgull"]},
		{"name": "California Gull", "sci": "Larus californicus", "ex": false, "keys": ["californiagull", "laruscalifornicus"]},
		{"name": "Vega Gull", "sci": "Larus vegae", "ex": false, "keys": ["larusvegae", "vegagull"]},
		{"name": "American Herring Gull", "sci": "Larus smithsonianus", "ex": false, "keys": ["americanherringgull", "herringgull", "larussmithsonianus"]},
		{"name": "Iceland Gull", "sci": "Larus glaucoides", "ex": false, "keys": ["icelandgull", "larusglaucoides"]},
		{"name": "Lesser Black-backed Gull", "sci": "Larus fuscus", "ex": false, "keys": ["larusfuscus", "lesserblackbackedgull"]},
		{"name": "Glaucous-winged Gull", "sci": "Larus glaucescens", "ex": false, "keys": ["glaucouswingedgull", "larusglaucescens"]},
		{"name": "Glaucous Gull", "sci": "Larus hyperboreus", "ex": false, "keys": ["glaucousgull", "larushyperboreus"]},
		{"name": "Great Black-backed Gull", "sci": "Larus marinus", "ex": false, "keys": ["greatblackbackedgull", "larusmarinus"]}
	] },
	{ family: "Tropicbirds", species: [
		{"name": "White-tailed Tropicbird", "sci": "Phaethon lepturus", "ex": false, "keys": ["phaethonlepturus", "whitetailedtropicbird"]},
		{"name": "Red-billed Tropicbird", "sci": "Phaethon aethereus", "ex": false, "keys": ["phaethonaethereus", "redbilledtropicbird"]}
	] },
	{ family: "Loons", species: [
		{"name": "Red-throated Loon", "sci": "Gavia stellata", "ex": false, "keys": ["gaviastellata", "redthroatedloon"]},
		{"name": "Arctic Loon", "sci": "Gavia arctica", "ex": false, "keys": ["arcticloon", "gaviaarctica"]},
		{"name": "Pacific Loon", "sci": "Gavia pacifica", "ex": false, "keys": ["gaviapacifica", "pacificloon"]},
		{"name": "Common Loon", "sci": "Gavia immer", "ex": false, "keys": ["commonloon", "gaviaimmer"]}
	] },
	{ family: "Albatrosses", species: [
		{"name": "Atlantic Yellow-nosed Albatross", "sci": "Thalassarche chlororhynchos", "ex": false, "keys": ["atlanticyellownosedalbatross", "thalassarchechlororhynchos"]},
		{"name": "Black-browed Albatross", "sci": "Thalassarche melanophris", "ex": false, "keys": ["blackbrowedalbatross", "thalassarchemelanophris"]}
	] },
	{ family: "Southern Storm-Petrels", species: [
		{"name": "Wilson's Storm-Petrel", "sci": "Oceanites oceanicus", "ex": false, "keys": ["oceanitesoceanicus", "wilsonsstormpetrel"]},
		{"name": "White-faced Storm-Petrel", "sci": "Pelagodroma marina", "ex": false, "keys": ["pelagodromamarina", "whitefacedstormpetrel"]}
	] },
	{ family: "Northern Storm-Petrels", species: [
		{"name": "European Storm-Petrel", "sci": "Hydrobates pelagicus", "ex": false, "keys": ["europeanstormpetrel", "hydrobatespelagicus"]},
		{"name": "Leach's Storm-Petrel", "sci": "Hydrobates leucorhoa", "ex": false, "keys": ["hydrobatesleucorhoa", "hydrobatesleucorhous", "leachsstormpetrel"]},
		{"name": "Band-rumped Storm-Petrel", "sci": "Hydrobates castro", "ex": false, "keys": ["bandrumpedstormpetrel", "hydrobatescastro"]}
	] },
	{ family: "Shearwaters and Petrels", species: [
		{"name": "Northern Fulmar", "sci": "Fulmarus glacialis", "ex": false, "keys": ["fulmarusglacialis", "northernfulmar"]},
		{"name": "Bermuda Petrel", "sci": "Pterodroma cahow", "ex": false, "keys": ["bermudapetrel", "pterodromacahow"]},
		{"name": "Black-capped Petrel", "sci": "Pterodroma hasitata", "ex": false, "keys": ["blackcappedpetrel", "pterodromahasitata"]},
		{"name": "Cape Verde/Desertas Petrel", "sci": "Pterodroma feae/deserta", "ex": false, "keys": ["capeverde/desertaspetrel", "capeverdepetrel", "desertaspetrel", "feaspetrel", "pterodromafeae/deserta"]},
		{"name": "Streaked Shearwater", "sci": "Calonectris leucomelas", "ex": false, "keys": ["calonectrisleucomelas", "streakedshearwater"]},
		{"name": "Scopoli's Shearwater", "sci": "Calonectris diomedea", "ex": false, "keys": ["calonectrisdiomedea", "scopolisshearwater"]},
		{"name": "Cory's Shearwater", "sci": "Calonectris borealis", "ex": false, "keys": ["calonectrisborealis", "corysshearwater"]},
		{"name": "Buller's Shearwater", "sci": "Ardenna bulleri", "ex": false, "keys": ["ardennabulleri", "bullersshearwater"]},
		{"name": "Sooty Shearwater", "sci": "Ardenna griseus", "ex": false, "keys": ["ardennagrisea", "ardennagriseus", "sootyshearwater"]},
		{"name": "Great Shearwater", "sci": "Ardenna gravis", "ex": false, "keys": ["ardennagravis", "greatshearwater"]},
		{"name": "Manx Shearwater", "sci": "Puffinus puffinus", "ex": false, "keys": ["manxshearwater", "puffinuspuffinus"]},
		{"name": "Sargasso Shearwater", "sci": "Puffinus lherminieri", "ex": false, "keys": ["puffinuslherminieri", "sargassoshearwater"]}
	] },
	{ family: "Storks", species: [
		{"name": "Wood Stork", "sci": "Mycteria americana", "ex": false, "keys": ["mycteriaamericana", "woodstork"]}
	] },
	{ family: "Frigatebirds", species: [
		{"name": "Magnificent Frigatebird", "sci": "Fregata magnificens", "ex": false, "keys": ["fregatamagnificens", "magnificentfrigatebird"]}
	] },
	{ family: "Boobies and Gannets", species: [
		{"name": "Masked Booby", "sci": "Sula dactylatra", "ex": false, "keys": ["maskedbooby", "suladactylatra"]},
		{"name": "Brown Booby", "sci": "Sula leucogaster", "ex": false, "keys": ["brownbooby", "sulaleucogaster"]},
		{"name": "Red-footed Booby", "sci": "Sula sula", "ex": false, "keys": ["redfootedbooby", "sulasula"]},
		{"name": "Northern Gannet", "sci": "Morus bassanus", "ex": false, "keys": ["morusbassanus", "northerngannet"]}
	] },
	{ family: "Anhingas", species: [
		{"name": "Anhinga", "sci": "Anhinga anhinga", "ex": false, "keys": ["anhinga", "anhingaanhinga"]}
	] },
	{ family: "Cormorants", species: [
		{"name": "Great Cormorant", "sci": "Phalacrocorax carbo", "ex": false, "keys": ["greatcormorant", "phalacrocoraxcarbo"]},
		{"name": "Double-crested Cormorant", "sci": "Phalacrocorax auritus", "ex": false, "keys": ["doublecrestedcormorant", "nannopterumauritum", "phalacrocoraxauritus"]},
		{"name": "Neotropic Cormorant", "sci": "Phalacrocorax brasilianus", "ex": false, "keys": ["nannopterumbrasilianum", "neotropiccormorant", "phalacrocoraxbrasilianus"]}
	] },
	{ family: "Ibises and Spoonbills", species: [
		{"name": "White Ibis", "sci": "Eudocimus albus", "ex": false, "keys": ["eudocimusalbus", "whiteibis"]},
		{"name": "Glossy Ibis", "sci": "Plegadis falcinellus", "ex": false, "keys": ["glossyibis", "plegadisfalcinellus"]},
		{"name": "White-faced Ibis", "sci": "Plegadis chihi", "ex": false, "keys": ["plegadischihi", "whitefacedibis"]},
		{"name": "Roseate Spoonbill", "sci": "Platalea ajaja", "ex": false, "keys": ["plataleaajaja", "roseatespoonbill"]}
	] },
	{ family: "Pelicans", species: [
		{"name": "American White Pelican", "sci": "Pelecanus erythrorhynchos", "ex": false, "keys": ["americanwhitepelican", "pelecanuserythrorhynchos"]},
		{"name": "Brown Pelican", "sci": "Pelecanus occidentalis", "ex": false, "keys": ["brownpelican", "pelecanusoccidentalis"]}
	] },
	{ family: "Herons, Egrets, and Bitterns", species: [
		{"name": "Least Bittern", "sci": "Ixobrychus exilis", "ex": false, "keys": ["botaurusexilis", "ixobrychusexilis", "leastbittern"]},
		{"name": "American Bittern", "sci": "Botaurus lentiginosus", "ex": false, "keys": ["americanbittern", "botauruslentiginosus"]},
		{"name": "Little Blue Heron", "sci": "Egretta caerulea", "ex": false, "keys": ["egrettacaerulea", "littleblueheron"]},
		{"name": "Tricolored Heron", "sci": "Egretta tricolor", "ex": false, "keys": ["egrettatricolor", "tricoloredheron"]},
		{"name": "Reddish Egret", "sci": "Egretta rufescens", "ex": false, "keys": ["egrettarufescens", "reddishegret"]},
		{"name": "Snowy Egret", "sci": "Egretta thula", "ex": false, "keys": ["egrettathula", "snowyegret"]},
		{"name": "Little Egret", "sci": "Egretta garzetta", "ex": false, "keys": ["egrettagarzetta", "littleegret"]},
		{"name": "Western Reef-Heron", "sci": "Egretta gularis", "ex": false, "keys": ["egrettagularis", "westernreefheron"]},
		{"name": "Black-crowned Night-Heron", "sci": "Nycticorax nycticorax", "ex": false, "keys": ["blackcrownednightheron", "nycticoraxnycticorax"]},
		{"name": "Yellow-crowned Night-Heron", "sci": "Nyctanassa violacea", "ex": false, "keys": ["nyctanassaviolacea", "yellowcrownednightheron"]},
		{"name": "Green Heron", "sci": "Butorides virescens", "ex": false, "keys": ["butoridesvirescens", "greenheron"]},
		{"name": "Great Egret", "sci": "Ardea alba", "ex": false, "keys": ["ardeaalba", "greategret"]},
		{"name": "Western Cattle Egret", "sci": "Ardea ibis", "ex": false, "keys": ["ardeaibis", "bubulcusibis", "cattleegret", "westerncattleegret"]},
		{"name": "Great Blue Heron", "sci": "Ardea herodias", "ex": false, "keys": ["ardeaherodias", "greatblueheron"]}
	] },
	{ family: "New World Vultures", species: [
		{"name": "Black Vulture", "sci": "Coragyps atratus", "ex": false, "keys": ["blackvulture", "coragypsatratus"]},
		{"name": "Turkey Vulture", "sci": "Cathartes aura", "ex": false, "keys": ["cathartesaura", "turkeyvulture"]}
	] },
	{ family: "Osprey", species: [
		{"name": "Osprey", "sci": "Pandion haliaetus", "ex": false, "keys": ["osprey", "pandionhaliaetus"]}
	] },
	{ family: "Hawks, Eagles, and Kites", species: [
		{"name": "White-tailed Kite", "sci": "Elanus leucurus", "ex": false, "keys": ["elanusleucurus", "whitetailedkite"]},
		{"name": "Swallow-tailed Kite", "sci": "Elanoides forficatus", "ex": false, "keys": ["elanoidesforficatus", "swallowtailedkite"]},
		{"name": "Golden Eagle", "sci": "Aquila chrysaetos", "ex": false, "keys": ["aquilachrysaetos", "goldeneagle"]},
		{"name": "Sharp-shinned Hawk", "sci": "Accipiter striatus", "ex": false, "keys": ["accipiterstriatus", "sharpshinnedhawk"]},
		{"name": "Cooper's Hawk", "sci": "Astur cooperii", "ex": false, "keys": ["accipitercooperii", "asturcooperii", "coopershawk"]},
		{"name": "American Goshawk", "sci": "Astur atricapillus", "ex": false, "keys": ["accipiteratricapillus", "americangoshawk", "asturatricapillus", "northerngoshawk"]},
		{"name": "Northern Harrier", "sci": "Circus hudsonius", "ex": false, "keys": ["circushudsonius", "northernharrier"]},
		{"name": "Western Marsh Harrier", "sci": "Circus aeruginosus", "ex": false, "keys": ["circusaeruginosus", "westernmarshharrier"]},
		{"name": "Bald Eagle", "sci": "Haliaeetus leucocephalus", "ex": false, "keys": ["baldeagle", "haliaeetusleucocephalus"]},
		{"name": "Mississippi Kite", "sci": "Ictinia mississippiensis", "ex": false, "keys": ["ictiniamississippiensis", "mississippikite"]},
		{"name": "Red-shouldered Hawk", "sci": "Buteo lineatus", "ex": false, "keys": ["buteolineatus", "redshoulderedhawk"]},
		{"name": "Broad-winged Hawk", "sci": "Buteo platypterus", "ex": false, "keys": ["broadwingedhawk", "buteoplatypterus"]},
		{"name": "Swainson's Hawk", "sci": "Buteo swainsoni", "ex": false, "keys": ["buteoswainsoni", "swainsonshawk"]},
		{"name": "Zone-tailed Hawk", "sci": "Buteo albonatus", "ex": false, "keys": ["buteoalbonatus", "buteoalbonotatus", "zonetailedhawk"]},
		{"name": "Red-tailed Hawk", "sci": "Buteo jamaicensis", "ex": false, "keys": ["buteojamaicensis", "redtailedhawk"]},
		{"name": "Rough-legged Hawk", "sci": "Buteo lagopus", "ex": false, "keys": ["buteolagopus", "roughleggedhawk"]}
	] },
	{ family: "Barn Owls", species: [
		{"name": "American Barn Owl", "sci": "Tyto furcata", "ex": false, "keys": ["americanbarnowl", "barnowl", "tytofurcata"]}
	] },
	{ family: "Owls", species: [
		{"name": "Eastern Screech-Owl", "sci": "Megascops asio", "ex": false, "keys": ["easternscreechowl", "megascopsasio"]},
		{"name": "Great Horned Owl", "sci": "Bubo virginianus", "ex": false, "keys": ["bubovirginianus", "greathornedowl"]},
		{"name": "Snowy Owl", "sci": "Bubo scandiacus", "ex": false, "keys": ["buboscandiacus", "snowyowl"]},
		{"name": "Northern Hawk Owl", "sci": "Surnia ulula", "ex": false, "keys": ["northernhawkowl", "surniaulula"]},
		{"name": "Burrowing Owl", "sci": "Athene cunicularia", "ex": false, "keys": ["athenecunicularia", "burrowingowl"]},
		{"name": "Barred Owl", "sci": "Strix varia", "ex": false, "keys": ["barredowl", "strixvaria"]},
		{"name": "Long-eared Owl", "sci": "Asio otus", "ex": false, "keys": ["asiootus", "longearedowl"]},
		{"name": "Short-eared Owl", "sci": "Asio flammeus", "ex": false, "keys": ["asioflammeus", "shortearedowl"]},
		{"name": "Boreal Owl", "sci": "Aegolius funereus", "ex": false, "keys": ["aegoliusfunereus", "borealowl"]},
		{"name": "Northern Saw-whet Owl", "sci": "Aegolius acadicus", "ex": false, "keys": ["aegoliusacadicus", "northernsawwhetowl"]}
	] },
	{ family: "Kingfishers", species: [
		{"name": "Belted Kingfisher", "sci": "Megaceryle alcyon", "ex": false, "keys": ["beltedkingfisher", "megacerylealcyon"]}
	] },
	{ family: "Woodpeckers", species: [
		{"name": "Red-headed Woodpecker", "sci": "Melanerpes erythrocephalus", "ex": false, "keys": ["melanerpeserythrocephalus", "redheadedwoodpecker"]},
		{"name": "Red-bellied Woodpecker", "sci": "Melanerpes carolinus", "ex": false, "keys": ["melanerpescarolinus", "redbelliedwoodpecker"]},
		{"name": "Yellow-bellied Sapsucker", "sci": "Sphyrapicus varius", "ex": false, "keys": ["sphyrapicusvarius", "yellowbelliedsapsucker"]},
		{"name": "American Three-toed Woodpecker", "sci": "Picoides dorsalis", "ex": false, "keys": ["americanthreetoedwoodpecker", "picoidesdorsalis"]},
		{"name": "Black-backed Woodpecker", "sci": "Picoides arcticus", "ex": false, "keys": ["blackbackedwoodpecker", "picoidesarcticus"]},
		{"name": "Downy Woodpecker", "sci": "Dryobates pubescens", "ex": false, "keys": ["downywoodpecker", "dryobatespubescens"]},
		{"name": "Red-cockaded Woodpecker", "sci": "Dryobates borealis", "ex": false, "keys": ["dryobatesborealis", "redcockadedwoodpecker"]},
		{"name": "Hairy Woodpecker", "sci": "Dryobates villosus", "ex": false, "keys": ["dryobatesvillosus", "hairywoodpecker"]},
		{"name": "Northern Flicker", "sci": "Colaptes auratus", "ex": false, "keys": ["colaptesauratus", "northernflicker"]},
		{"name": "Pileated Woodpecker", "sci": "Dryocopus pileatus", "ex": false, "keys": ["dryocopuspileatus", "pileatedwoodpecker"]}
	] },
	{ family: "Falcons and Caracaras", species: [
		{"name": "Crested Caracara", "sci": "Caracara cheriway", "ex": false, "keys": ["caracaracheriway", "caracaraplancus", "crestedcaracara"]},
		{"name": "Eurasian Kestrel", "sci": "Falco tinnunculus", "ex": false, "keys": ["eurasiankestrel", "falcotinnunculus"]},
		{"name": "American Kestrel", "sci": "Falco sparverius", "ex": false, "keys": ["americankestrel", "falcosparverius"]},
		{"name": "Merlin", "sci": "Falco columbarius", "ex": false, "keys": ["falcocolumbarius", "merlin"]},
		{"name": "Gyrfalcon", "sci": "Falco rusticolus", "ex": false, "keys": ["falcorusticolus", "gyrfalcon"]},
		{"name": "Peregrine Falcon", "sci": "Falco peregrinus", "ex": false, "keys": ["falcoperegrinus", "peregrinefalcon"]},
		{"name": "Prairie Falcon", "sci": "Falco mexicanus", "ex": false, "keys": ["falcomexicanus", "prairiefalcon"]}
	] },
	{ family: "Parrots and Parakeets", species: [
		{"name": "Monk Parakeet", "sci": "Myiopsitta monachus", "ex": false, "keys": ["monkparakeet", "myiopsittamonachus"]},
		{"name": "Carolina Parakeet", "sci": "Conuropsis carolinensis", "ex": true, "keys": ["carolinaparakeet", "conuropsiscarolinensis"]}
	] },
	{ family: "Tyrant Flycatchers", species: [
		{"name": "Ash-throated Flycatcher", "sci": "Myiarchus cinerascens", "ex": false, "keys": ["ashthroatedflycatcher", "myiarchuscinerascens"]},
		{"name": "Great Crested Flycatcher", "sci": "Myiarchus crinitus", "ex": false, "keys": ["greatcrestedflycatcher", "myiarchuscrinitus"]},
		{"name": "Sulphur-bellied/Streaked Flycatcher", "sci": "Myiodynastes luteiventris/maculatus", "ex": false, "keys": ["myiodynastesluteiventris/maculatus", "streakedflycatcher", "sulphurbellied/streakedflycatcher", "sulphurbelliedflycatcher"]},
		{"name": "Tropical Kingbird", "sci": "Tyrannus melancholicus", "ex": false, "keys": ["tropicalkingbird", "tyrannusmelancholicus"]},
		{"name": "Cassin's Kingbird", "sci": "Tyrannus vociferans", "ex": false, "keys": ["cassinskingbird", "tyrannusvociferans"]},
		{"name": "Western Kingbird", "sci": "Tyrannus verticalis", "ex": false, "keys": ["tyrannusverticalis", "westernkingbird"]},
		{"name": "Eastern Kingbird", "sci": "Tyrannus tyrannus", "ex": false, "keys": ["easternkingbird", "tyrannustyrannus"]},
		{"name": "Gray Kingbird", "sci": "Tyrannus dominicensis", "ex": false, "keys": ["graykingbird", "tyrannusdominicensis"]},
		{"name": "Scissor-tailed Flycatcher", "sci": "Tyrannus forficatus", "ex": false, "keys": ["scissortailedflycatcher", "tyrannusforficatus"]},
		{"name": "Fork-tailed Flycatcher", "sci": "Tyrannus savana", "ex": false, "keys": ["forktailedflycatcher", "tyrannussavana"]},
		{"name": "Olive-sided Flycatcher", "sci": "Contopus cooperi", "ex": false, "keys": ["contopuscooperi", "olivesidedflycatcher"]},
		{"name": "Eastern Wood-Pewee", "sci": "Contopus virens", "ex": false, "keys": ["contopusvirens", "easternwoodpewee"]},
		{"name": "Yellow-bellied Flycatcher", "sci": "Empidonax flaviventris", "ex": false, "keys": ["empidonaxflaviventris", "yellowbelliedflycatcher"]},
		{"name": "Acadian Flycatcher", "sci": "Empidonax virescens", "ex": false, "keys": ["acadianflycatcher", "empidonaxvirescens"]},
		{"name": "Alder Flycatcher", "sci": "Empidonax alnorum", "ex": false, "keys": ["alderflycatcher", "empidonaxalnorum"]},
		{"name": "Willow Flycatcher", "sci": "Empidonax traillii", "ex": false, "keys": ["empidonaxtraillii", "willowflycatcher"]},
		{"name": "Least Flycatcher", "sci": "Empidonax minimus", "ex": false, "keys": ["empidonaxminimus", "leastflycatcher"]},
		{"name": "Hammond's Flycatcher", "sci": "Empidonax hammondii", "ex": false, "keys": ["empidonaxhammondii", "hammondsflycatcher"]},
		{"name": "Western Flycatcher", "sci": "Empidonax difficilis", "ex": false, "keys": ["empidonaxdifficilis", "westernflycatcher"]},
		{"name": "Black Phoebe", "sci": "Sayornis nigricans", "ex": false, "keys": ["blackphoebe", "sayornisnigricans"]},
		{"name": "Eastern Phoebe", "sci": "Sayornis phoebe", "ex": false, "keys": ["easternphoebe", "sayornisphoebe"]},
		{"name": "Say's Phoebe", "sci": "Sayornis saya", "ex": false, "keys": ["sayornissaya", "saysphoebe"]},
		{"name": "Vermilion Flycatcher", "sci": "Pyrocephalus rubinus", "ex": false, "keys": ["pyrocephalusrubinus", "vermilionflycatcher"]}
	] },
	{ family: "Vireos", species: [
		{"name": "White-eyed Vireo", "sci": "Vireo griseus", "ex": false, "keys": ["vireogriseus", "whiteeyedvireo"]},
		{"name": "Bell's Vireo", "sci": "Vireo bellii", "ex": false, "keys": ["bellsvireo", "vireobellii"]},
		{"name": "Yellow-throated Vireo", "sci": "Vireo flavifrons", "ex": false, "keys": ["vireoflavifrons", "yellowthroatedvireo"]},
		{"name": "Cassin's Vireo", "sci": "Vireo cassinii", "ex": false, "keys": ["cassinsvireo", "vireocassinii"]},
		{"name": "Blue-headed Vireo", "sci": "Vireo solitarius", "ex": false, "keys": ["blueheadedvireo", "vireosolitarius"]},
		{"name": "Philadelphia Vireo", "sci": "Vireo philadelphicus", "ex": false, "keys": ["philadelphiavireo", "vireophiladelphicus"]},
		{"name": "Western Warbling Vireo", "sci": "Vireo swainsoni", "ex": false, "keys": ["vireoswainsoni", "westernwarblingvireo"]},
		{"name": "Eastern Warbling Vireo", "sci": "Vireo gilvus", "ex": false, "keys": ["easternwarblingvireo", "vireogilvus", "warblingvireo"]},
		{"name": "Red-eyed Vireo", "sci": "Vireo olivaceus", "ex": false, "keys": ["redeyedvireo", "vireoolivaceus"]},
		{"name": "Yellow-green Vireo", "sci": "Vireo flavoviridis", "ex": false, "keys": ["vireoflavoviridis", "yellowgreenvireo"]},
		{"name": "Black-whiskered Vireo", "sci": "Vireo altiloquus", "ex": false, "keys": ["blackwhiskeredvireo", "vireoaltiloquus"]}
	] },
	{ family: "Shrikes", species: [
		{"name": "Loggerhead Shrike", "sci": "Lanius ludovicianus", "ex": false, "keys": ["laniusludovicianus", "loggerheadshrike"]},
		{"name": "Northern Shrike", "sci": "Lanius borealis", "ex": false, "keys": ["laniusborealis", "northernshrike"]}
	] },
	{ family: "Crows and Jays", species: [
		{"name": "Blue Jay", "sci": "Cyanocitta cristata", "ex": false, "keys": ["bluejay", "cyanocittacristata"]},
		{"name": "American Crow", "sci": "Corvus brachyrhynchos", "ex": false, "keys": ["americancrow", "corvusbrachyrhynchos"]},
		{"name": "Fish Crow", "sci": "Corvus ossifragus", "ex": false, "keys": ["corvusossifragus", "fishcrow"]},
		{"name": "Common Raven", "sci": "Corvus corax", "ex": false, "keys": ["commonraven", "corvuscorax"]}
	] },
	{ family: "Chickadees and Titmice", species: [
		{"name": "Carolina Chickadee", "sci": "Poecile carolinensis", "ex": false, "keys": ["carolinachickadee", "poecilecarolinensis"]},
		{"name": "Black-capped Chickadee", "sci": "Poecile atricapillus", "ex": false, "keys": ["blackcappedchickadee", "poecileatricapillus"]},
		{"name": "Boreal Chickadee", "sci": "Poecile hudsonicus", "ex": false, "keys": ["borealchickadee", "poecilehudsonicus"]},
		{"name": "Tufted Titmouse", "sci": "Baeolophus bicolor", "ex": false, "keys": ["baeolophusbicolor", "tuftedtitmouse"]}
	] },
	{ family: "Larks", species: [
		{"name": "Horned Lark", "sci": "Eremophila alpestris", "ex": false, "keys": ["eremophilaalpestris", "hornedlark"]}
	] },
	{ family: "Swallows", species: [
		{"name": "Bank Swallow", "sci": "Riparia riparia", "ex": false, "keys": ["bankswallow", "ripariariparia"]},
		{"name": "Tree Swallow", "sci": "Tachycineta bicolor", "ex": false, "keys": ["tachycinetabicolor", "treeswallow"]},
		{"name": "Violet-green Swallow", "sci": "Tachycineta thalassina", "ex": false, "keys": ["tachycinetathalassina", "violetgreenswallow"]},
		{"name": "Northern Rough-winged Swallow", "sci": "Stelgidopteryx serripennis", "ex": false, "keys": ["northernroughwingedswallow", "stelgidopteryxserripennis"]},
		{"name": "Brown-chested Martin", "sci": "Progne tapera", "ex": false, "keys": ["brownchestedmartin", "prognetapera"]},
		{"name": "Purple Martin", "sci": "Progne subis", "ex": false, "keys": ["prognesubis", "purplemartin"]},
		{"name": "Barn Swallow", "sci": "Hirundo rustica", "ex": false, "keys": ["barnswallow", "hirundorustica"]},
		{"name": "Cliff Swallow", "sci": "Petrochelidon pyrrhonota", "ex": false, "keys": ["cliffswallow", "petrochelidonpyrrhonota"]},
		{"name": "Cave Swallow", "sci": "Petrochelidon fulva", "ex": false, "keys": ["caveswallow", "petrochelidonfulva"]}
	] },
	{ family: "Kinglets", species: [
		{"name": "Ruby-crowned Kinglet", "sci": "Regulus calendula", "ex": false, "keys": ["corthyliocalendula", "reguluscalendula", "rubycrownedkinglet"]},
		{"name": "Golden-crowned Kinglet", "sci": "Regulus satrapa", "ex": false, "keys": ["goldencrownedkinglet", "regulussatrapa"]}
	] },
	{ family: "Waxwings", species: [
		{"name": "Bohemian Waxwing", "sci": "Bombycilla garrulus", "ex": false, "keys": ["bohemianwaxwing", "bombycillagarrulus"]},
		{"name": "Cedar Waxwing", "sci": "Bombycilla cedrorum", "ex": false, "keys": ["bombycillacedrorum", "cedarwaxwing"]}
	] },
	{ family: "Nuthatches", species: [
		{"name": "Red-breasted Nuthatch", "sci": "Sitta canadensis", "ex": false, "keys": ["redbreastednuthatch", "sittacanadensis"]},
		{"name": "White-breasted Nuthatch", "sci": "Sitta carolinensis", "ex": false, "keys": ["sittacarolinensis", "whitebreastednuthatch"]},
		{"name": "Brown-headed Nuthatch", "sci": "Sitta pusilla", "ex": false, "keys": ["brownheadednuthatch", "sittapusilla"]}
	] },
	{ family: "Treecreepers", species: [
		{"name": "Brown Creeper", "sci": "Certhia americana", "ex": false, "keys": ["browncreeper", "certhiaamericana"]}
	] },
	{ family: "Gnatcatchers", species: [
		{"name": "Blue-gray Gnatcatcher", "sci": "Polioptila caerulea", "ex": false, "keys": ["bluegraygnatcatcher", "polioptilacaerulea"]}
	] },
	{ family: "Wrens", species: [
		{"name": "Rock Wren", "sci": "Salpinctes obsoletus", "ex": false, "keys": ["rockwren", "salpinctesobsoletus"]},
		{"name": "Bewick's Wren", "sci": "Thryomanes bewickii", "ex": false, "keys": ["bewickswren", "thryomanesbewickii"]},
		{"name": "Carolina Wren", "sci": "Thryothorus ludovicianus", "ex": false, "keys": ["carolinawren", "thryothorusludovicianus"]},
		{"name": "Northern House Wren", "sci": "Troglodytes aedon", "ex": false, "keys": ["housewren", "northernhousewren", "troglodytesaedon"]},
		{"name": "Winter Wren", "sci": "Troglodytes hiemalis", "ex": false, "keys": ["troglodyteshiemalis", "winterwren"]},
		{"name": "Sedge Wren", "sci": "Cistothorus platensis", "ex": false, "keys": ["cistothorusplatensis", "cistothorusstellaris", "sedgewren"]},
		{"name": "Marsh Wren", "sci": "Cistothorus palustris", "ex": false, "keys": ["cistothoruspalustris", "marshwren"]}
	] },
	{ family: "Mockingbirds and Thrashers", species: [
		{"name": "Gray Catbird", "sci": "Dumetella carolinensis", "ex": false, "keys": ["dumetellacarolinensis", "graycatbird"]},
		{"name": "Brown Thrasher", "sci": "Toxostoma rufum", "ex": false, "keys": ["brownthrasher", "toxostomarufum"]},
		{"name": "Sage Thrasher", "sci": "Oreoscoptes montanus", "ex": false, "keys": ["oreoscoptesmontanus", "sagethrasher"]},
		{"name": "Northern Mockingbird", "sci": "Mimus polyglottos", "ex": false, "keys": ["mimuspolyglottos", "northernmockingbird"]}
	] },
	{ family: "Starlings", species: [
		{"name": "European Starling", "sci": "Sturnus vulgaris", "ex": false, "keys": ["europeanstarling", "sturnusvulgaris"]}
	] },
	{ family: "Thrushes", species: [
		{"name": "Eastern Bluebird", "sci": "Sialia sialis", "ex": false, "keys": ["easternbluebird", "sialiasialis"]},
		{"name": "Mountain Bluebird", "sci": "Sialia currucoides", "ex": false, "keys": ["mountainbluebird", "sialiacurrucoides"]},
		{"name": "Townsend's Solitaire", "sci": "Myadestes townsendi", "ex": false, "keys": ["myadestestownsendi", "townsendssolitaire"]},
		{"name": "Veery", "sci": "Catharus fuscescens", "ex": false, "keys": ["catharusfuscescens", "veery"]},
		{"name": "Gray-cheeked Thrush", "sci": "Catharus minimus", "ex": false, "keys": ["catharusminimus", "graycheekedthrush"]},
		{"name": "Bicknell's Thrush", "sci": "Catharus bicknelli", "ex": false, "keys": ["bicknellsthrush", "catharusbicknelli"]},
		{"name": "Swainson's Thrush", "sci": "Catharus ustulatus", "ex": false, "keys": ["catharusustulatus", "swainsonsthrush"]},
		{"name": "Hermit Thrush", "sci": "Catharus guttatus", "ex": false, "keys": ["catharusguttatus", "hermitthrush"]},
		{"name": "Wood Thrush", "sci": "Hylocichla mustelina", "ex": false, "keys": ["hylocichlamustelina", "woodthrush"]},
		{"name": "American Robin", "sci": "Turdus migratorius", "ex": false, "keys": ["americanrobin", "turdusmigratorius"]},
		{"name": "Varied Thrush", "sci": "Ixoreus naevius", "ex": false, "keys": ["ixoreusnaevius", "variedthrush"]}
	] },
	{ family: "Old World Flycatchers", species: [
		{"name": "European Robin", "sci": "Erithacus rubecula", "ex": false, "keys": ["erithacusrubecula", "europeanrobin"]},
		{"name": "Red-flanked Bluetail", "sci": "Tarsiger cyanurus", "ex": false, "keys": ["redflankedbluetail", "tarsigercyanurus"]},
		{"name": "Northern Wheatear", "sci": "Oenanthe oenanthe", "ex": false, "keys": ["northernwheatear", "oenantheoenanthe"]}
	] },
	{ family: "Old World Sparrows", species: [
		{"name": "House Sparrow", "sci": "Passer domesticus", "ex": false, "keys": ["housesparrow", "passerdomesticus"]},
		{"name": "Eurasian Tree Sparrow", "sci": "Passer montanus", "ex": false, "keys": ["eurasiantreesparrow", "passermontanus"]}
	] },
	{ family: "Wagtails and Pipits", species: [
		{"name": "American Pipit", "sci": "Anthus rubescens", "ex": false, "keys": ["americanpipit", "anthusrubescens"]}
	] },
	{ family: "Finches and Allies", species: [
		{"name": "Brambling", "sci": "Fringilla montifringilla", "ex": false, "keys": ["brambling", "fringillamontifringilla"]},
		{"name": "Evening Grosbeak", "sci": "Coccothraustes vespertinus", "ex": false, "keys": ["coccothraustesvespertinus", "eveninggrosbeak"]},
		{"name": "Pine Grosbeak", "sci": "Pinicola enucleator", "ex": false, "keys": ["pinegrosbeak", "pinicolaenucleator"]},
		{"name": "House Finch", "sci": "Haemorhous mexicanus", "ex": false, "keys": ["haemorhousmexicanus", "housefinch"]},
		{"name": "Purple Finch", "sci": "Haemorhous purpureus", "ex": false, "keys": ["haemorhouspurpureus", "purplefinch"]},
		{"name": "Redpoll", "sci": "Acanthis flammea", "ex": false, "keys": ["acanthisflammea", "commonredpoll", "hoaryredpoll", "redpoll"]},
		{"name": "Red Crossbill", "sci": "Loxia curvirostra", "ex": false, "keys": ["loxiacurvirostra", "redcrossbill"]},
		{"name": "White-winged Crossbill", "sci": "Loxia leucoptera", "ex": false, "keys": ["loxialeucoptera", "whitewingedcrossbill"]},
		{"name": "Pine Siskin", "sci": "Spinus pinus", "ex": false, "keys": ["pinesiskin", "spinuspinus"]},
		{"name": "American Goldfinch", "sci": "Spinus tristis", "ex": false, "keys": ["americangoldfinch", "spinustristis"]}
	] },
	{ family: "Longspurs and Snow Buntings", species: [
		{"name": "Lapland Longspur", "sci": "Calcarius lapponicus", "ex": false, "keys": ["calcariuslapponicus", "laplandlongspur"]},
		{"name": "Chestnut-collared Longspur", "sci": "Calcarius ornatus", "ex": false, "keys": ["calcariusornatus", "chestnutcollaredlongspur"]},
		{"name": "Smith's Longspur", "sci": "Calcarius pictus", "ex": false, "keys": ["calcariuspictus", "smithslongspur"]},
		{"name": "Snow Bunting", "sci": "Plectrophenax nivalis", "ex": false, "keys": ["plectrophenaxnivalis", "snowbunting"]}
	] },
	{ family: "New World Sparrows", species: [
		{"name": "Cassin's Sparrow", "sci": "Peucaea cassinii", "ex": false, "keys": ["cassinssparrow", "peucaeacassinii"]},
		{"name": "Bachman's Sparrow", "sci": "Peucaea aestivalis", "ex": false, "keys": ["bachmanssparrow", "peucaeaaestivalis"]},
		{"name": "Grasshopper Sparrow", "sci": "Ammodramus savannarum", "ex": false, "keys": ["ammodramussavannarum", "grasshoppersparrow"]},
		{"name": "Black-throated Sparrow", "sci": "Amphispiza bilineata", "ex": false, "keys": ["amphispizabilineata", "blackthroatedsparrow"]},
		{"name": "Lark Sparrow", "sci": "Chondestes grammacus", "ex": false, "keys": ["chondestesgrammacus", "larksparrow"]},
		{"name": "Lark Bunting", "sci": "Calamospiza melanocorys", "ex": false, "keys": ["calamospizamelanocorys", "larkbunting"]},
		{"name": "Chipping Sparrow", "sci": "Spizella passerina", "ex": false, "keys": ["chippingsparrow", "spizellapasserina"]},
		{"name": "Clay-colored Sparrow", "sci": "Spizella pallida", "ex": false, "keys": ["claycoloredsparrow", "spizellapallida"]},
		{"name": "Field Sparrow", "sci": "Spizella pusilla", "ex": false, "keys": ["fieldsparrow", "spizellapusilla"]},
		{"name": "Brewer's Sparrow", "sci": "Spizella breweri", "ex": false, "keys": ["brewerssparrow", "spizellabreweri"]},
		{"name": "Fox Sparrow", "sci": "Passerella iliaca", "ex": false, "keys": ["foxsparrow", "passerellailiaca"]},
		{"name": "American Tree Sparrow", "sci": "Spizelloides arborea", "ex": false, "keys": ["americantreesparrow", "spizelloidesarborea"]},
		{"name": "Dark-eyed Junco", "sci": "Junco hyemalis", "ex": false, "keys": ["darkeyedjunco", "juncohyemalis"]},
		{"name": "White-crowned Sparrow", "sci": "Zonotrichia leucophrys", "ex": false, "keys": ["whitecrownedsparrow", "zonotrichialeucophrys"]},
		{"name": "Golden-crowned Sparrow", "sci": "Zonotrichia atricapilla", "ex": false, "keys": ["goldencrownedsparrow", "zonotrichiaatricapilla"]},
		{"name": "Harris's Sparrow", "sci": "Zonotrichia querula", "ex": false, "keys": ["harrisssparrow", "zonotrichiaquerula"]},
		{"name": "White-throated Sparrow", "sci": "Zonotrichia albicollis", "ex": false, "keys": ["whitethroatedsparrow", "zonotrichiaalbicollis"]},
		{"name": "Vesper Sparrow", "sci": "Pooecetes gramineus", "ex": false, "keys": ["pooecetesgramineus", "vespersparrow"]},
		{"name": "Le Conte's Sparrow", "sci": "Ammospiza leconteii", "ex": false, "keys": ["ammospizaleconteii", "lecontessparrow"]},
		{"name": "Seaside Sparrow", "sci": "Ammospiza maritima", "ex": false, "keys": ["ammospizamaritima", "seasidesparrow"]},
		{"name": "Nelson's Sparrow", "sci": "Ammospiza nelsoni", "ex": false, "keys": ["ammospizanelsoni", "nelsonssparrow"]},
		{"name": "Saltmarsh Sparrow", "sci": "Ammospiza caudacuta", "ex": false, "keys": ["ammospizacaudacuta", "saltmarshsparrow"]},
		{"name": "Henslow's Sparrow", "sci": "Centronyx henslowii", "ex": false, "keys": ["centronyxhenslowii", "henslowssparrow"]},
		{"name": "Savannah Sparrow", "sci": "Passerculus sandwichensis", "ex": false, "keys": ["passerculussandwichensis", "savannahsparrow"]},
		{"name": "Song Sparrow", "sci": "Melospiza melodia", "ex": false, "keys": ["melospizamelodia", "songsparrow"]},
		{"name": "Lincoln's Sparrow", "sci": "Melospiza lincolnii", "ex": false, "keys": ["lincolnssparrow", "melospizalincolnii"]},
		{"name": "Swamp Sparrow", "sci": "Melospiza georgiana", "ex": false, "keys": ["melospizageorgiana", "swampsparrow"]},
		{"name": "Green-tailed Towhee", "sci": "Pipilo chlorurus", "ex": false, "keys": ["greentailedtowhee", "pipilochlorurus"]},
		{"name": "Spotted Towhee", "sci": "Pipilo maculatus", "ex": false, "keys": ["pipilomaculatus", "spottedtowhee"]},
		{"name": "Eastern Towhee", "sci": "Pipilo erythrophthalmus", "ex": false, "keys": ["easterntowhee", "pipiloerythrophthalmus"]}
	] },
	{ family: "Yellow-breasted Chat", species: [
		{"name": "Yellow-breasted Chat", "sci": "Icteria virens", "ex": false, "keys": ["icteriavirens", "yellowbreastedchat"]}
	] },
	{ family: "Blackbirds, Orioles, and Allies", species: [
		{"name": "Yellow-headed Blackbird", "sci": "Xanthocephalus xanthocephalus", "ex": false, "keys": ["xanthocephalusxanthocephalus", "yellowheadedblackbird"]},
		{"name": "Bobolink", "sci": "Dolichonyx oryzivorus", "ex": false, "keys": ["bobolink", "dolichonyxoryzivorus"]},
		{"name": "Eastern Meadowlark", "sci": "Sturnella magna", "ex": false, "keys": ["easternmeadowlark", "sturnellamagna"]},
		{"name": "Western Meadowlark", "sci": "Sturnella neglecta", "ex": false, "keys": ["sturnellaneglecta", "westernmeadowlark"]},
		{"name": "Orchard Oriole", "sci": "Icterus spurius", "ex": false, "keys": ["icterusspurius", "orchardoriole"]},
		{"name": "Bullock's Oriole", "sci": "Icterus bullockii", "ex": false, "keys": ["bullocksoriole", "icterusbullockii"]},
		{"name": "Baltimore Oriole", "sci": "Icterus galbula", "ex": false, "keys": ["baltimoreoriole", "icterusgalbula"]},
		{"name": "Red-winged Blackbird", "sci": "Agelaius phoeniceus", "ex": false, "keys": ["agelaiusphoeniceus", "redwingedblackbird"]},
		{"name": "Brown-headed Cowbird", "sci": "Molothrus ater", "ex": false, "keys": ["brownheadedcowbird", "molothrusater"]},
		{"name": "Rusty Blackbird", "sci": "Euphagus carolinus", "ex": false, "keys": ["euphaguscarolinus", "rustyblackbird"]},
		{"name": "Brewer's Blackbird", "sci": "Euphagus cyanocephalus", "ex": false, "keys": ["brewersblackbird", "euphaguscyanocephalus"]},
		{"name": "Common Grackle", "sci": "Quiscalus quiscula", "ex": false, "keys": ["commongrackle", "quiscalusquiscula"]},
		{"name": "Boat-tailed Grackle", "sci": "Quiscalus major", "ex": false, "keys": ["boattailedgrackle", "quiscalusmajor"]}
	] },
	{ family: "New World Warblers", species: [
		{"name": "Ovenbird", "sci": "Seiurus aurocapilla", "ex": false, "keys": ["ovenbird", "seiurusaurocapilla"]},
		{"name": "Worm-eating Warbler", "sci": "Helmitheros vermivorum", "ex": false, "keys": ["helmitherosvermivorum", "wormeatingwarbler"]},
		{"name": "Louisiana Waterthrush", "sci": "Parkesia motacilla", "ex": false, "keys": ["louisianawaterthrush", "parkesiamotacilla"]},
		{"name": "Northern Waterthrush", "sci": "Parkesia noveboracensis", "ex": false, "keys": ["northernwaterthrush", "parkesianoveboracensis"]},
		{"name": "Golden-winged Warbler", "sci": "Vermivora chrysoptera", "ex": false, "keys": ["goldenwingedwarbler", "vermivorachrysoptera"]},
		{"name": "Blue-winged Warbler", "sci": "Vermivora cyanoptera", "ex": false, "keys": ["bluewingedwarbler", "vermivoracyanoptera"]},
		{"name": "Black-and-white Warbler", "sci": "Mniotilta varia", "ex": false, "keys": ["blackandwhitewarbler", "mniotiltavaria"]},
		{"name": "Prothonotary Warbler", "sci": "Protonotaria citrea", "ex": false, "keys": ["prothonotarywarbler", "protonotariacitrea"]},
		{"name": "Swainson's Warbler", "sci": "Limnothlypis swainsonii", "ex": false, "keys": ["limnothlypisswainsonii", "swainsonswarbler"]},
		{"name": "Tennessee Warbler", "sci": "Leiothlypis peregrina", "ex": false, "keys": ["leiothlypisperegrina", "tennesseewarbler"]},
		{"name": "Orange-crowned Warbler", "sci": "Leiothlypis celata", "ex": false, "keys": ["leiothlypiscelata", "orangecrownedwarbler"]},
		{"name": "Nashville Warbler", "sci": "Leiothlypis ruficapilla", "ex": false, "keys": ["leiothlypisruficapilla", "nashvillewarbler"]},
		{"name": "Virginia's Warbler", "sci": "Leiothlypis virginiae", "ex": false, "keys": ["leiothlypisvirginiae", "virginiaswarbler"]},
		{"name": "Connecticut Warbler", "sci": "Oporornis agilis", "ex": false, "keys": ["connecticutwarbler", "oporornisagilis"]},
		{"name": "MacGillivray's Warbler", "sci": "Geothlypis tolmiei", "ex": false, "keys": ["geothlypistolmiei", "macgillivrayswarbler"]},
		{"name": "Mourning Warbler", "sci": "Geothlypis philadelphia", "ex": false, "keys": ["geothlypisphiladelphia", "mourningwarbler"]},
		{"name": "Kentucky Warbler", "sci": "Geothlypis formosa", "ex": false, "keys": ["geothlypisformosa", "kentuckywarbler"]},
		{"name": "Common Yellowthroat", "sci": "Geothlypis trichas", "ex": false, "keys": ["commonyellowthroat", "geothlypistrichas"]},
		{"name": "Hooded Warbler", "sci": "Setophaga citrina", "ex": false, "keys": ["hoodedwarbler", "setophagacitrina"]},
		{"name": "American Redstart", "sci": "Setophaga ruticilla", "ex": false, "keys": ["americanredstart", "setophagaruticilla"]},
		{"name": "Kirtland's Warbler", "sci": "Setophaga kirtlandii", "ex": false, "keys": ["kirtlandswarbler", "setophagakirtlandii"]},
		{"name": "Cape May Warbler", "sci": "Setophaga tigrina", "ex": false, "keys": ["capemaywarbler", "setophagatigrina"]},
		{"name": "Cerulean Warbler", "sci": "Setophaga cerulea", "ex": false, "keys": ["ceruleanwarbler", "setophagacerulea"]},
		{"name": "Northern Parula", "sci": "Setophaga americana", "ex": false, "keys": ["northernparula", "setophagaamericana"]},
		{"name": "Magnolia Warbler", "sci": "Setophaga magnolia", "ex": false, "keys": ["magnoliawarbler", "setophagamagnolia"]},
		{"name": "Bay-breasted Warbler", "sci": "Setophaga castanea", "ex": false, "keys": ["baybreastedwarbler", "setophagacastanea"]},
		{"name": "Blackburnian Warbler", "sci": "Setophaga fusca", "ex": false, "keys": ["blackburnianwarbler", "setophagafusca"]},
		{"name": "Northern Yellow Warbler", "sci": "Setophaga aestiva", "ex": false, "keys": ["northernyellowwarbler", "setophagaaestiva", "setophagapetechia", "yellowwarbler"]},
		{"name": "Chestnut-sided Warbler", "sci": "Setophaga pensylvanica", "ex": false, "keys": ["chestnutsidedwarbler", "setophagapensylvanica"]},
		{"name": "Blackpoll Warbler", "sci": "Setophaga striata", "ex": false, "keys": ["blackpollwarbler", "setophagastriata"]},
		{"name": "Black-throated Blue Warbler", "sci": "Setophaga caerulescens", "ex": false, "keys": ["blackthroatedbluewarbler", "setophagacaerulescens"]},
		{"name": "Palm Warbler", "sci": "Setophaga palmarum", "ex": false, "keys": ["palmwarbler", "setophagapalmarum"]},
		{"name": "Pine Warbler", "sci": "Setophaga pinus", "ex": false, "keys": ["pinewarbler", "setophagapinus"]},
		{"name": "Yellow-rumped Warbler", "sci": "Setophaga coronata", "ex": false, "keys": ["myrtlewarbler", "setophagacoronata", "yellowrumpedwarbler"]},
		{"name": "Yellow-throated Warbler", "sci": "Setophaga dominica", "ex": false, "keys": ["setophagadominica", "yellowthroatedwarbler"]},
		{"name": "Prairie Warbler", "sci": "Setophaga discolor", "ex": false, "keys": ["prairiewarbler", "setophagadiscolor"]},
		{"name": "Black-throated Gray Warbler", "sci": "Setophaga nigrescens", "ex": false, "keys": ["blackthroatedgraywarbler", "setophaganigrescens"]},
		{"name": "Townsend's Warbler", "sci": "Setophaga townsendi", "ex": false, "keys": ["setophagatownsendi", "townsendswarbler"]},
		{"name": "Black-throated Green Warbler", "sci": "Setophaga virens", "ex": false, "keys": ["blackthroatedgreenwarbler", "setophagavirens"]},
		{"name": "Canada Warbler", "sci": "Cardellina canadensis", "ex": false, "keys": ["canadawarbler", "cardellinacanadensis"]},
		{"name": "Wilson's Warbler", "sci": "Cardellina pusilla", "ex": false, "keys": ["cardellinapusilla", "wilsonswarbler"]}
	] },
	{ family: "Cardinals, Grosbeaks, and Allies", species: [
		{"name": "Summer Tanager", "sci": "Piranga rubra", "ex": false, "keys": ["pirangarubra", "summertanager"]},
		{"name": "Scarlet Tanager", "sci": "Piranga olivacea", "ex": false, "keys": ["pirangaolivacea", "scarlettanager"]},
		{"name": "Western Tanager", "sci": "Piranga ludoviciana", "ex": false, "keys": ["pirangaludoviciana", "westerntanager"]},
		{"name": "Northern Cardinal", "sci": "Cardinalis cardinalis", "ex": false, "keys": ["cardinaliscardinalis", "northerncardinal"]},
		{"name": "Rose-breasted Grosbeak", "sci": "Pheucticus ludovicianus", "ex": false, "keys": ["pheucticusludovicianus", "rosebreastedgrosbeak"]},
		{"name": "Black-headed Grosbeak", "sci": "Pheucticus melanocephalus", "ex": false, "keys": ["blackheadedgrosbeak", "pheucticusmelanocephalus"]},
		{"name": "Blue Grosbeak", "sci": "Passerina caerulea", "ex": false, "keys": ["bluegrosbeak", "passerinacaerulea"]},
		{"name": "Lazuli Bunting", "sci": "Passerina amoena", "ex": false, "keys": ["lazulibunting", "passerinaamoena"]},
		{"name": "Indigo Bunting", "sci": "Passerina cyanea", "ex": false, "keys": ["indigobunting", "passerinacyanea"]},
		{"name": "Painted Bunting", "sci": "Passerina ciris", "ex": false, "keys": ["paintedbunting", "passerinaciris"]},
		{"name": "Dickcissel", "sci": "Spiza americana", "ex": false, "keys": ["dickcissel", "spizaamericana"]}
	] }
];
