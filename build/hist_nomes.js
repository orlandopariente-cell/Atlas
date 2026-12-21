// Nomes em português para os mapas históricos (historical-basemaps vem em inglês).
// Primeiro o dicionário exato; depois regras para padrões ("Kingdom of X", "X (France)"...); o resto fica como está
// (muitos são nomes próprios de povos, que não se traduzem).
const fs=require('fs'),path=require('path');
const D=`Maya chiefdoms and states|Chefaturas e Estados maias
minor states|Pequenos Estados
Mauryan Empire|Império Máuria
Seleucid Kingdom|Reino Selêucida
Seleucid Empire|Império Selêucida
Zhangzhung Kingdom|Reino de Zhangzhung
Kingdom of Syphax|Reino de Sífax
Turcik tribes|Tribos túrquicas
Rome|Roma
Roman Republic|República Romana
Carthage|Cartago
Macedon and Hellenic League|Macedônia e Liga Helênica
Mauretania|Mauritânia
Numidia|Numídia
Parthia|Pártia
Bactria|Báctria
Dardania|Dardânia
Pergamon|Pérgamo
Sarmates|Sármatas
Dacians|Dácios
Norsemen|Nórdicos
Colchis|Cólquida
Sabines|Sabinos
Judea|Judeia
Ptolemaic Kingdom|Reino Ptolomaico
Ptolemaic|Reino Ptolomaico
Bosporan Kingdom|Reino do Bósforo
Bosporian Kingdom|Reino do Bósforo
Odrysian Kingdom|Reino Odrísio
Sardinia|Sardenha
Navarre|Navarra
Corsica|Córsega
Trebizond|Trebizonda
Ryazan|Riazan
Raška|Rascia
Britany|Bretanha
Hanover|Hanôver
Tuscany|Toscana
Saxony|Saxônia
Venetia|Vêneto
Lombardy|Lombardia
Helvetic Republic|República Helvética
Thuringia|Turíngia
Hamburg|Hamburgo
Modena|Módena
Mecklenburg-Schwerin|Mecklemburgo-Schwerin
Mecklenburg-Strelitz|Mecklemburgo-Strelitz
Brunswick|Brunsvique
Bremen|Brema
Lübeck|Lubeque
Baden|Bade
Holstein|Holsácia
Russian Empire|Império Russo
USSR|União Soviética
Tsardom of Muscovy|Czarado da Moscóvia
Grand Duchy of Moscow|Grão-Ducado de Moscou
Siberians|Povos da Sibéria
central Asian khanates|Canatos da Ásia Central
Qing Empire|Império Qing (China)
Manchu Empire|Império Manchu (Qing)
Paleo-Siberian hunter-gatherers|Caçadores-coletores paleossiberianos
Arctic marine mammal hunters|Caçadores de mamíferos marinhos do Ártico
Rupert's Land|Terra de Rupert
Mongol Empire|Império Mongol
Great Khanate|Grande Canato (Mongóis)
United States|Estados Unidos
USA|Estados Unidos
United States of America|Estados Unidos
Khoisan|Coissãs
Chagatai Khanate|Canato de Chagatai
Saharan pastoral nomads|Pastores nômades do Saara
Kalmar Union|União de Kalmar
Abbasid Caliphate|Califado Abássida
Denmark-Norway|Dinamarca-Noruega
Bantu peoples|Povos bantos
Finno-Ugric taiga hunter-gatherers|Caçadores-coletores fino-úgricos da taiga
Khanate of the Golden Horde|Horda Dourada
Golden Horde|Horda Dourada
Australian aboriginal hunter-gatherers|Povos aborígenes da Austrália
Kingdom of Brazil|Reino do Brasil
Viceroyalty of Brazil|Vice-Reino do Brasil
Portuguese Brazil|Brasil português
Dutch Brazil|Brasil holandês
Subarctic forest hunter-gatherers|Caçadores-coletores das florestas subárticas
Ming Chinese Empire|Império Ming (China)
Ming Empire|Império Ming (China)
Proto-Altaic pastoralists|Pastores proto-altaicos
Achaemenid Empire|Império Aquemênida (Pérsia)
Inuit|Inuítes
Ottoman Empire|Império Otomano
Ottoman Sultanate|Sultanato Otomano
Mandatory Palestine|Mandato da Palestina
Dutch Formosa|Formosa holandesa
Austrian Netherlands|Países Baixos austríacos
Ceylon (Dutch)|Ceilão (holandês)
Netherlands Antilles|Antilhas Holandesas
Portuguese Guinea|Guiné Portuguesa
Republic of the Seven Zenden|República dos Sete Dízimos (Valais)
French West Africa|África Ocidental Francesa
French Equatorial Africa|África Equatorial Francesa
Chinese Warlords|Senhores da guerra chineses
Chinese warlords|Senhores da guerra chineses
Post-Ming Warlords|Senhores da guerra pós-Ming
West African cereal farmers|Agricultores de cereais da África Ocidental
Tuareg Nomadic Tribes|Tuaregues
Touareg|Tuaregues
White Horde|Horda Branca
Blue Horde|Horda Azul
Nogai Horde|Horda Nogai
Timurid Empire|Império Timúrida
Timurid Emirates|Emirados Timúridas
Kara Khitai Khaganate|Canato Kara-Khitai
Roman Empire|Império Romano
Western Roman Empire|Império Romano do Ocidente
Eastern Roman Empire|Império Romano do Oriente
Byzantine Empire|Império Bizantino
Empire of Alexander|Império de Alexandre
Uyghurs|Uigures
Tibetan Empire|Império Tibetano
Viceroyalty of New Spain|Vice-Reino da Nova Espanha
Viceroyalty of Peru|Vice-Reino do Peru
Viceroyalty of the Río de la Plata|Vice-Reino do Rio da Prata
Viceroyalty of New Granada|Vice-Reino de Nova Granada
United Provinces of the Río de la Plata|Províncias Unidas do Rio da Prata
Spanish Habsburg|Espanha dos Habsburgos
Xiongnu|Xiongnu (hunos do norte da China)
Southern Xiongnu|Xiongnu do Sul
S. Xiongnu|Xiongnu do Sul
United Kingdom|Reino Unido
UK|Reino Unido
United Kingdom of Great Britain and Ireland|Reino Unido da Grã-Bretanha e Irlanda
British Raj|Índia Britânica
British East India Company|Companhia Britânica das Índias Orientais
Savanna hunter-gatherers|Caçadores-coletores da savana
Eastern North American hunter-gatherers|Caçadores-coletores do leste da América do Norte
Manioc farmers|Agricultores de mandioca
Maize farmers|Agricultores de milho
Han|Império Han (China)
Michif Piyii (Métis)|Métis
Ilkhanate|Ilcanato
Mughal Empire|Império Mogol
Amazon hunter-gatherers|Caçadores-coletores da Amazônia
Tang Empire|Império Tang (China)
Song Empire|Império Song (China)
Cuman Khanates|Canatos cumanos
Tungus|Tungues
Tungusic Tribes|Povos tungues
Plain bison hunters|Caçadores de bisões das planícies
Slavonic tribes|Tribos eslavas
Quazaq Khanate|Canato Cazaque
Jin|Império Jin (China)
Sultanate of Delhi|Sultanato de Délhi
Berber Tribes|Tribos berberes
Tupis|Tupis
Turan|Turan
Desert hunter-gatherers|Caçadores-coletores do deserto
Persia|Pérsia
Persi|Pérsia
Gupta Empire|Império Gupta
Tibet|Tibete
Anglo-Egyptian Sudan|Sudão Anglo-Egípcio
Maratha Confederacy|Confederação Marata
Mahratta states|Estados maratas
Buwayhid Emirates|Emirados Buídas
Buyid Emirate|Emirado Buída
Buyid dynasty|Dinastia Buída
Empire of Japan|Império do Japão
Imperial Japan|Império do Japão
Safavid Empire|Império Safávida (Pérsia)
Far Eastern SSR|República Soviética do Extremo Oriente
Pampas cultures|Povos dos pampas
Arabia|Arábia
Arabs|Árabes
Belgian Congo|Congo Belga
Zaire (Belgium)|Congo Belga
Khazars|Cázaros
Inca Empire|Império Inca
Parthian Empire|Império Parta
Union of South Africa|União Sul-Africana
Chukchi|Chukchis
Zhou states|Estados Zhou (China)
Permians|Permianos
Islamic and Hindu states|Estados islâmicos e hindus
Emirate of the White Sheep Turks|Emirado do Carneiro Branco
Xinjiang|Xinjiang
Fatimid Caliphate|Califado Fatímida
Kyivan Rus|Rus de Kiev
Rus' Khaganate|Canato da Rus
Principality of Kyiv|Principado de Kiev
Other Rus Principalities|Outros principados da Rus
Rajput kingdoms|Reinos rajputes
Rajput Clans and Small States|Clãs e pequenos estados rajputes
Arabia (Nejd)|Arábia (Négede)
Nejd|Négede
Hejaz|Hejaz
Novgorod|Novgorod
Principality of Novgorod|Principado de Novgorod
Poland-Lithuania|Polônia-Lituânia
Polish–Lithuanian Commonwealth|República das Duas Nações (Polônia-Lituânia)
Sweden–Norway|Suécia-Noruega
Libya (IT)|Líbia (Itália)
Malaysian Islamic states|Estados islâmicos malaios
Carolingian Empire|Império Carolíngio
Dutch East Indies|Índias Orientais Holandesas
Netherlands Indies|Índias Orientais Holandesas
Mamluke Sultanate|Sultanato Mameluco
Manchuria|Manchúria
Hindu kingdoms|Reinos hindus
minor Hindu kingdoms|Pequenos reinos hindus
Hindu kingdoms and republics|Reinos e repúblicas hindus
Hindu states|Estados hindus
minor Hindu and Buddhist kingdoms|Pequenos reinos hindus e budistas
minor Hindu and Buddhist states|Pequenos estados hindus e budistas
Islamic states|Estados islâmicos
Islamic city-states|Cidades-Estado islâmicas
Sámi|Sámis
Saami|Sámis
Samis|Sámis
Oirat Confederation|Confederação Oirate
Wallmapu (Mapuche)|Wallmapu (mapuches)
Mapuche|Mapuches
Austronesians|Austronésios
Holy Roman Empire|Sacro Império Romano-Germânico
Ghaznavid Emirate|Emirado Gasnévida
Sixteen Kingdoms|Dezesseis Reinos (China)
Saka Kingdom|Reino Saka
Hunnic Empire|Império Huno
Khiva Khanate|Canato de Khiva
Bukara Khanate|Canato de Bukhara
Bokhara Khanate|Canato de Bukhara
Khanate of Sibir|Canato da Sibéria
Angola (Portugal)|Angola (Portugal)
Suren Kingdom|Reino de Suren
Emirate of Bin Shal'an|Emirado de Bin Shalan
Rhodesia|Rodésia
Northern Rhodesia|Rodésia do Norte
Southern Rhodesia|Rodésia do Sul
Abyssinia|Abissínia
Ethiopia (Italy)|Etiópia (Itália)
Volga Bulgars|Búlgaros do Volga
Bulgar Khanate|Canato Búlgaro
Bulgars|Búlgaros
Kushan Empire|Império Kushan
Liao|Império Liao (China)
Sokoto Caliphate|Califado de Sokoto
Iron Age megalith cultures|Culturas megalíticas da Idade do Ferro
German Empire|Império Alemão
German E. Africa (Tanganyika)|África Oriental Alemã (Tanganica)
German South-West Africa|Sudoeste Africano Alemão
Kamerun|Camarões (Alemanha)
Xixia|Xia Ocidental
Austro-Hungarian Empire|Império Austro-Húngaro
Austria Hungary|Áustria-Hungria
Austrian Empire|Império Austríaco
Fulani Empire|Império Fulani
Ayutthaya|Reino de Aiutaia
Caliphate of Córdoba|Califado de Córdoba
Emirate of Córdoba|Emirado de Córdoba
Papuan neolithic farmers|Agricultores neolíticos da Papua
Papuans|Papuas
Papu|Papuas
Avars|Ávaros
Rattanakosin Kingdom|Reino do Sião
Andean hunter-gatherers|Caçadores-coletores dos Andes
Carthaginian Empire|Império Cartaginês
Almohad Caliphate|Califado Almóada
Hafsid Caliphate|Califado Háfsida
Grand Duchy of Finland|Grão-Ducado da Finlândia
Mozambique (Portugal)|Moçambique (Portugal)
Portuguese East Africa|África Oriental Portuguesa
Quechua|Quéchuas
Malays|Malaios
Malay|Malaios
French Indochina|Indochina Francesa
French Indo-China|Indochina Francesa
North American Pacific foraging, hunting and fishing peoples|Caçadores, coletores e pescadores do Pacífico norte-americano
Burmese kingdoms|Reinos birmaneses
Songhai|Império Songai
Aghlabid Emirate|Emirado Aglábida
Makkura|Macúria
British Protectorate|Protetorado britânico
Srivijaya Empire|Império Srivijaya
Kingdom of France|Reino da França
Idrisid Caliphate|Califado Idríssida
British East Africa|África Oriental Britânica
Cape Colony|Colônia do Cabo
Mesopotamia (GB)|Mesopotâmia (Reino Unido)
Dominion of Newfoundland|Domínio da Terra Nova
Meroe|Méroe
Principality of Vladimir-Suzdal|Principado de Vladimir-Súzdal
Madagascar (France)|Madagascar (França)
Malagasy|Madagascar
Chalukya Empire|Império Chalukya
Kingdom of Hungary|Reino da Hungria
Imperial Hungary|Hungria imperial
Tiahuanaco Empire|Tiahuanaco
Khmer Empire|Império Khmer
Magyars|Magiares
Algiers|Argel
Caribbean hunter-gatherers|Caçadores-coletores do Caribe
Siam|Sião
Mwenemutapa|Monomotapa
Kanem-Bornu|Kanem-Bornu
Algeria (FR)|Argélia (França)
Algeria (France)|Argélia (França)
Mesoamerican city-states and chiefdoms|Cidades-Estado e chefaturas mesoamericanas
Himyarite Kingdom|Reino Himiarita
Celts|Celtas
Celtic kingdoms|Reinos celtas
Crimean Khanate|Canato da Crimeia
Finns|Finlandeses
British Somaliland|Somalilândia Britânica
Italian Somaliland|Somália Italiana
Huari Empire|Império Wari
Wari|Império Wari
English territory|Território inglês
England and Ireland|Inglaterra e Irlanda
Northmen|Nórdicos (vikings)
Danes|Dinamarqueses
Swedes and Goths|Suecos e godos
Castille|Castela
Castile|Castela
Aragón|Aragão
Tokugawa shogunate|Xogunato Tokugawa
Shogun Japan (Kamakura)|Japão (xogunato Kamakura)
Japan (Warring States)|Japão (Período Sengoku)
Imperial Japan (Fujiwara)|Japão imperial (Fujiwara)
Japan (USA)|Japão (ocupação dos EUA)
Patagonian shellfish and marine mammal hunters|Coletores de mariscos e caçadores marinhos da Patagônia
Shellfish gatherers|Coletores de mariscos
Andean states and chiefdoms|Estados e chefaturas andinos
Aymara kingdoms|Reinos aimarás
Aymara|Aimarás
Vijayanagara|Império Vijayanagara
Watassid Morocco|Marrocos (Oatácidas)
Wattasid Caliphate|Marrocos (Oatácidas)
Seljuk Caliphate|Império Seljúcida
Khwarazmian dynasty|Império Corásmio
Morocco (France)|Marrocos (França)
Kingdom of Italy|Reino da Itália
Shan states|Estados Shan
Angevin Empire|Império Angevino
Syria (France)|Síria (França)
Maya city-states|Cidades-Estado maias
Mayas|Maias
Zayyanid Caliphate|Reino Zianida
Tukular Caliphate|Império Tucolor
Caucasian Alans|Alanos do Cáucaso
Alans|Alanos
Ethiopian highland farmers|Agricultores do planalto etíope
Dutch Guinea|Guiné Holandesa
West Germany|Alemanha Ocidental
East Germany|Alemanha Oriental
Germany (Soviet)|Alemanha (ocupação soviética)
Germany (UK)|Alemanha (ocupação britânica)
Germany (USA)|Alemanha (ocupação dos EUA)
Aztec Empire|Império Asteca
Mexihcah (Triple Alliance)|Astecas (Tríplice Aliança)
Prussia|Prússia
Hausa States|Estados hauçás
Yugoslavia|Iugoslávia
Principality of Galicia-Volhynia|Principado da Galícia-Volínia
Empire of Ghana|Império de Gana
Byelarus|Bielorrússia
White Russia|Bielorrússia
Luisiana|Luisiana
Late Jomon culture|Cultura Jomon tardia
Rajputana|Rajputana
Transvaal|Transvaal
Maori|Maoris
Maoris|Maoris
Māori|Maoris
Astrakhan Khanate|Canato de Astracã
Kazan Khanate|Canato de Kazan
Muscat and Oman|Mascate e Omã
Congo (France)|Congo (França)
Oman (British Raj)|Omã (Índia Britânica)
Chola Empire|Império Chola
Kashmir and Ladakh|Caxemira e Ladaque
Axum|Reino de Axum
Annam|Aname
Đại Việt|Dai Viet (Vietnã)
Iroquois|Iroqueses
Yemen (UK)|Iêmen (Reino Unido)
Sultanate of Zanzibar|Sultanato de Zanzibar
Victoria (UK)|Victoria (Reino Unido)
Spanish Sahara|Saara Espanhol
Illyrians|Ilírios
Kingdom of Pagan|Reino de Pagan
Cappadocia|Capadócia
Wadai Empire|Império Wadai
Tripolitana (UK Lybia)|Tripolitânia (Reino Unido)
Cyraneica (UK Lybia)|Cirenaica (Reino Unido)
Fezzan (Frech Lybia)|Fezã (França)
Mordvinians|Mordóvios
Baltic tribes|Tribos bálticas
Laotian states|Estados laosianos
Florida (Spain)|Flórida (Espanha)
Teutonic Knights|Ordem Teutônica
Koguryo|Goguryeo
Goryeo|Goryeo (Coreia)
Icelandic Commonwealth|Estado Livre Islandês
Great Zimbabwe|Grande Zimbábue
Czechoslovakia|Tchecoslováquia
Greek city-states|Cidades-Estado gregas
Nabatean Kingdom|Reino Nabateu
East Java|Java Oriental
First Samori Empire|Império de Samori
Gold Coast|Costa do Ouro
Malacca|Malaca
Merinides|Marínidas
Korea (USSR)|Coreia (ocupação soviética)
Korea (USA)|Coreia (ocupação dos EUA)
Dacia|Dácia
Scythians|Citas
Beothuk|Beothuks
Boethuk|Beothuks
Dutch Guiana|Guiana Holandesa
British Guiana|Guiana Britânica
Orange Free State|Estado Livre de Orange
Kingdom of Ireland|Reino da Irlanda
Irlanda|Irlanda
Eritrea (Italy)|Eritreia (Itália)
Tonkin|Tonquim
Bavaria|Baviera
Kingdom of the Two Sicilies|Reino das Duas Sicílias
Sicily|Sicília
Bosporan Kingdom|Reino do Bósforo
Cuba (Spain)|Cuba (Espanha)
Senegal (FR)|Senegal (França)
Bosnia|Bósnia
Nyasaland|Niassalândia
Scotland|Escócia
England|Inglaterra
Trucial Oman|Costa dos Piratas (Omã da Trégua)
Champa City States|Cidades-Estado de Champa
Togoland|Togolândia
Asturias|Astúrias
Moche|Moche
Chimú|Chimu
Kingdom of Hungary|Reino da Hungria
Mercia|Mércia
Kingdom of Ireland|Reino da Irlanda
Zulu|Zulus
Abdelouadides|Reino Zianida
Tekohá (Guarani)|Tekohá (guaranis)
Tekohá (Ñandeva - Avá Guaraní)|Tekohá (ñandevas, avá-guaranis)
Kaingang|Caingangues
Charrúa|Charruas
Paleo-Inuit|Paleoinuítes
Mebêngôkre (Kayapó)|Mebêngôkre (caiapós)
Sataré-Mawé|Sateré-Mawé
Yanomami|Ianomâmis
Taino|Taínos
Lokono (Arawak)|Lokono (aruaques)
Rio De Oro|Rio de Ouro
Western Australia (UK)|Austrália Ocidental (Reino Unido)
Queensland (UK)|Queensland (Reino Unido)
Northern Territory (UK)|Território do Norte (Reino Unido)
South Australia (UK)|Austrália do Sul (Reino Unido)
New South Wales|Nova Gales do Sul
New South Wales (UK)|Nova Gales do Sul (Reino Unido)
Quebec|Quebec
Kingdom of Ireland|Reino da Irlanda
Dutch settlements|Assentamentos holandeses
Comté de Toulouse|Condado de Toulouse
León|Leão
Lan Na|Lanna
Mataram|Mataram
Pallava state|Estado Pallava
Gurjara Pratihara|Gurjara-Pratihara
Rashtrakuta state|Estado Rashtrakuta
Palas|Império Pala
Bengal|Bengala
Punjab|Punjab
Orissa|Orissa
Mysore|Mysore
Sind|Sind
Mesopotamia|Mesopotâmia
Egypt|Egito
Kingdom of Egypt|Reino do Egito
Papal States|Estados Pontifícios
Kō Hawaiʻi Paeʻāina (Hawaiian Kingdom)|Reino do Havaí
Mossi States|Estados mossis
Sinhalese kingdom|Reino cingalês
Borgu States|Estados de Borgu
Rift Valley States|Estados do Vale do Rift
Turks and Caicos Islands|Ilhas Turcas e Caicos
Gambia, The|Gâmbia
Bell-shaped burials culture|Cultura dos túmulos em forma de sino
Plain-Pottery culture|Cultura da cerâmica lisa
Brushed Pottery culture|Cultura da cerâmica escovada
Hopewell Culture|Cultura Hopewell
Adena Culture|Cultura Adena
Swift Creek Culture|Cultura Swift Creek
Marksville Culture|Cultura Marksville
Eastern Masurian culture|Cultura da Masúria Oriental
Milograd culture|Cultura de Milograd
Laurel complex|Complexo Laurel
Plateau fichers and hunter gatherers|Pescadores e caçadores-coletores do planalto
French Guiana|Guiana Francesa
Venice|Veneza
Ceylon|Ceilão
Naples|Nápoles
Swiss Confederation|Confederação Suíça
Spanish Morocco|Marrocos Espanhol
Dutch Republic|República Holandesa
Cochin China|Cochinchina
Burgandy|Borgonha
Castilla|Castela
Habsburg Netherlands|Países Baixos dos Habsburgos
Florence|Florença
Virginia|Virgínia
Massachusetts Bay|Baía de Massachusetts
New France|Nova França
Tripolitania|Tripolitânia
Cyrenaica|Cirenaica
Spanish Guinea|Guiné Espanhola
Bosnia-Herzegovina|Bósnia-Herzegovina
Pomerania|Pomerânia
Prussians|Prussianos
Sinhalese kingdoms|Reinos cingaleses
Pueblos|Povos pueblo
Tunisia|Tunísia
Simhala|Reino cingalês
Teutonic Order|Ordem Teutônica`;
const DICT={};for(const l of D.split('\n')){const [a,b]=l.split('|');if(a&&b)DICT[a.trim()]=b.trim()}
// países atuais: o nome em inglês de countries.json vira o nome em português
try{for(const f of JSON.parse(fs.readFileSync(path.join(__dirname,'..','countries.json'),'utf8'))){const p=f.properties;if(p.en&&!DICT[p.en])DICT[p.en]=p.pt}}catch(e){}
Object.assign(DICT,{'Czech Republic':'Tchéquia','Korea':'Coreia','Korea, Republic of':'Coreia do Sul',"Korea, Democratic People's Republic of":'Coreia do Norte','Tanzania, United Republic of':'Tanzânia','Ivory Coast':'Costa do Marfim','Western Sahara':'Saara Ocidental','Congo':'Congo','Zaire':'Zaire','Burma':'Birmânia','Myanmar':'Mianmar','Persia':'Pérsia','Netherlands':'Países Baixos','Holland':'Países Baixos','Russia':'Rússia','Vietnam':'Vietnã','Iran':'Irã','Greenland':'Groenlândia','Iceland':'Islândia','Libya':'Líbia','Syria':'Síria','Turkey':'Turquia','Laos':'Laos','Iraq':'Iraque','Spain':'Espanha','France':'França','Portugal':'Portugal','Sweden':'Suécia','Norway':'Noruega','Denmark':'Dinamarca','Finland':'Finlândia','Poland':'Polônia','Hungary':'Hungria','Austria':'Áustria','Germany':'Alemanha','Italy':'Itália','Belgium':'Bélgica','Greece':'Grécia','Romania':'Romênia','Bulgaria':'Bulgária','Serbia':'Sérvia','Lithuania':'Lituânia','Latvia':'Letônia','Ireland':'Irlanda','Japan':'Japão','China':'China','Mongolia':'Mongólia','India':'Índia','Brazil':'Brasil','Mexico':'México','Peru':'Peru','Chile':'Chile','Argentina':'Argentina','Bolivia':'Bolívia','Paraguay':'Paraguai','Uruguay':'Uruguai','Colombia':'Colômbia','Venezuela':'Venezuela','Ecuador':'Equador','Canada':'Canadá','Australia':'Austrália','New Zealand':'Nova Zelândia','Morocco':'Marrocos','Algeria':'Argélia','Tunisia':'Tunísia','Egypt':'Egito','Sudan':'Sudão','Ethiopia':'Etiópia','Mali':'Mali','Niger':'Níger','Chad':'Chade','Angola':'Angola','Mozambique':'Moçambique','Namibia':'Namíbia','South Africa':'África do Sul','Madagascar':'Madagascar','Kenya':'Quênia','Somalia':'Somália','Saudi Arabia':'Arábia Saudita','Yemen':'Iêmen','Oman':'Omã','Afghanistan':'Afeganistão','Pakistan':'Paquistão','Kazakhstan':'Cazaquistão','Uzbekistan':'Uzbequistão','Turkmenistan':'Turcomenistão','Ukraine':'Ucrânia','Philippines':'Filipinas','Indonesia':'Indonésia','Thailand':'Tailândia','Cambodia':'Camboja','Malaysia':'Malásia','Malaya':'Malaia','Guiana':'Guiana','Suriname':'Suriname','Guyana':'Guiana','Cuba':'Cuba','Florida':'Flórida','Armenia':'Armênia','Azerbaijan':'Azerbaijão','Jordan':'Jordânia','Nepal':'Nepal','Ghana':'Gana','Guinea':'Guiné','Senegal':'Senegal','Gabon':'Gabão','Cameroon':'Camarões','French Cameroons':'Camarões Franceses','Zimbabwe':'Zimbábue','Zambia':'Zâmbia','Malawi':'Malaui','Botswana':'Botsuana','Uganda':'Uganda','Rwanda':'Ruanda','Burundi':'Burundi','Eritrea':'Eritreia','Benin':'Benin','Nigeria':'Nigéria','Mauritania':'Mauritânia','Central African Republic':'República Centro-Africana','Burkina Faso':'Burkina Faso','Kyrgyzstan':'Quirguistão','Tajikistan':'Tajiquistão','Bangladesh':'Bangladesh','Honduras':'Honduras','Nicaragua':'Nicarágua','Guatemala':'Guatemala','Papua New Guinea':'Papua-Nova Guiné','United Arab Emirates':'Emirados Árabes Unidos','Muscat':'Mascate','Mascat':'Mascate','Zanzibar':'Zanzibar','Lahore':'Lahore','Gujarat':'Guzerate','Assam':'Assam','Champa':'Champa','Saba':'Sabá','Hadramaut':'Hadramaute','Darfur':'Darfur','Kanem':'Kanem','Kong Empire':'Império Kong','Asante':'Axânti','Oyo':'Oió','Luba':'Luba','Lunda':'Lunda','Shona':'Xonas','Imerina':'Imerina','Merina Kingdom':'Reino Merina','Wadai':'Wadai','Tunis':'Túnis'});
const RULES=[[/^Kingdom of (.+)$/,'Reino de $1'],[/^Empire of (.+)$/,'Império de $1'],[/^Sultanate of (.+)$/,'Sultanato de $1'],[/^Khanate of (.+)$/,'Canato de $1'],[/^Principality of (.+)$/,'Principado de $1'],[/^Grand Duchy of (.+)$/,'Grão-Ducado de $1'],[/^Duchy of (.+)$/,'Ducado de $1'],[/^Emirate of (.+)$/,'Emirado de $1'],[/^Caliphate of (.+)$/,'Califado de $1'],[/^Republic of (.+)$/,'República de $1'],[/^County of (.+)$/,'Condado de $1'],
 [/^(.+) Khanate$/,'Canato de $1'],[/^(.+) Sultanate$/,'Sultanato de $1'],[/^(.+) Emirate$/,'Emirado de $1'],[/^(.+) Kingdom$/,'Reino de $1'],[/^(.+) [Ee]mpire$/,'Império $1'],[/^(.+) [Cc]ulture$/,'Cultura $1'],[/^(.+) states$/,'Estados $1'],[/^(.+) [Ss]tate$/,'Estado $1'],[/^(.+) hunter-gatherers$/,'Caçadores-coletores ($1)'],[/^(.+) farmers$/,'Agricultores ($1)'],[/^(.+) [Tt]ribes$/,'Tribos $1']];
const OWN={'France':'França','FR':'França','Frech Lybia':'França','UK':'Reino Unido','GB':'Reino Unido','Portugal':'Portugal','Belgium':'Bélgica','Italy':'Itália','IT':'Itália','Spain':'Espanha','Netherlands':'Países Baixos','USA':'EUA','USSR':'URSS','Soviet':'URSS','Egypt':'Egito','Germany':'Alemanha','Denmark':'Dinamarca','Japan':'Japão'};
function pt(n){
 if(n==null)return n;n=String(n).trim();if(DICT[n])return DICT[n];
 const m=n.match(/^(.+?) \((.+)\)$/);if(m&&OWN[m[2]])return pt(m[1])+' ('+OWN[m[2]]+')';
 for(const [re,to] of RULES)if(re.test(n)){const r=n.replace(re,to);return r.replace(/\$1/g,'')}
 return n;
}
module.exports={pt,DICT};
