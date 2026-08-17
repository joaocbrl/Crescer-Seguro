var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_setores_censitrios_csa_1 = new ol.format.GeoJSON();
var features_setores_censitrios_csa_1 = format_setores_censitrios_csa_1.readFeatures(json_setores_censitrios_csa_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_setores_censitrios_csa_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_setores_censitrios_csa_1.addFeatures(features_setores_censitrios_csa_1);
var lyr_setores_censitrios_csa_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_setores_censitrios_csa_1, 
                style: style_setores_censitrios_csa_1,
                popuplayertitle: 'setores_censitários_csa',
                interactive: true,
                title: '<img src="styles/legend/setores_censitrios_csa_1.png" /> setores_censitários_csa'
            });
var format_concentracao_familias_final_2 = new ol.format.GeoJSON();
var features_concentracao_familias_final_2 = format_concentracao_familias_final_2.readFeatures(json_concentracao_familias_final_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_concentracao_familias_final_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_concentracao_familias_final_2.addFeatures(features_concentracao_familias_final_2);
var lyr_concentracao_familias_final_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_concentracao_familias_final_2, 
                style: style_concentracao_familias_final_2,
                popuplayertitle: 'concentracao_familias_final',
                interactive: true,
    title: 'concentracao_familias_final<br />\
    <img src="styles/legend/concentracao_familias_final_2_0.png" /> 0 - 4<br />\
    <img src="styles/legend/concentracao_familias_final_2_1.png" /> 4 - 11<br />\
    <img src="styles/legend/concentracao_familias_final_2_2.png" /> 11 - 30<br />\
    <img src="styles/legend/concentracao_familias_final_2_3.png" /> 30 - 60<br />\
    <img src="styles/legend/concentracao_familias_final_2_4.png" /> 60 - 88<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_setores_censitrios_csa_1.setVisible(true);lyr_concentracao_familias_final_2.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_setores_censitrios_csa_1,lyr_concentracao_familias_final_2];
lyr_setores_censitrios_csa_1.set('fieldAliases', {'CD_SETOR': 'CD_SETOR', 'NM_BAIRRO': 'NM_BAIRRO', 'NM_NU': 'NM_NU', 'NM_FCU': 'NM_FCU', 'NM_AGLOM': 'NM_AGLOM', 'CD_SETOR_N': 'CD_SETOR_N', 'count_num': 'count_num', });
lyr_concentracao_familias_final_2.set('fieldAliases', {'latitude': 'latitude', 'longitude': 'longitude', 'count': 'count', });
lyr_setores_censitrios_csa_1.set('fieldImages', {'CD_SETOR': 'TextEdit', 'NM_BAIRRO': 'TextEdit', 'NM_NU': 'TextEdit', 'NM_FCU': 'TextEdit', 'NM_AGLOM': 'TextEdit', 'CD_SETOR_N': 'TextEdit', 'count_num': 'TextEdit', });
lyr_concentracao_familias_final_2.set('fieldImages', {'latitude': 'TextEdit', 'longitude': 'TextEdit', 'count': 'Range', });
lyr_setores_censitrios_csa_1.set('fieldLabels', {'CD_SETOR': 'no label', 'NM_BAIRRO': 'no label', 'NM_NU': 'no label', 'NM_FCU': 'no label', 'NM_AGLOM': 'no label', 'CD_SETOR_N': 'no label', 'count_num': 'no label', });
lyr_concentracao_familias_final_2.set('fieldLabels', {'latitude': 'no label', 'longitude': 'no label', 'count': 'inline label - visible with data', });
lyr_concentracao_familias_final_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});