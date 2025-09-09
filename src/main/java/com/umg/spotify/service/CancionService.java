
package com.umg.spotify.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.umg.spotify.model.CancionModel;
import org.apache.hc.client5.http.classic.methods.HttpGet;
import org.apache.hc.client5.http.classic.methods.HttpPost;
import org.apache.hc.client5.http.classic.methods.HttpDelete;
import org.apache.hc.client5.http.classic.methods.HttpPut;
import org.apache.hc.client5.http.entity.EntityBuilder;
import org.apache.hc.client5.http.impl.classic.CloseableHttpClient;
import org.apache.hc.client5.http.impl.classic.HttpClients;
import org.apache.hc.core5.http.ClassicHttpResponse;
import org.apache.hc.core5.http.ContentType;
import java.io.InputStream;
import java.util.List;
//public class CancionService {
//    
//}



public class CancionService {
    private static final String BASE_URL = "https://test-nwk8.onrender.com/api/song"; // hasta donde esta el .com es lo de render, luego pones el /api/lo que sea que le hayas puesto al de routes
    private static final ObjectMapper mapper = new ObjectMapper(); //generas el mapper, para emparejar las ondas

    // GET clientes - recorda que de primero el tipo de datos que maneja, luego el nombre (getCancion) y luego por excepciones
    public List<CancionModel> getCancion() throws Exception { // esto representa lo que hacemos con thunder
        try (CloseableHttpClient cancion = HttpClients.createDefault()) {
            HttpGet request = new HttpGet(BASE_URL); //como cuando escribimos en thunder el URL
            ClassicHttpResponse response = (ClassicHttpResponse) cancion.execute(request); // el execute request equivale dale enter
            InputStream is = response.getEntity().getContent(); //pide el contenido del json que normalmente nos muestra thunder
            return mapper.readValue(is, new TypeReference<List<CancionModel>>() {});//esta funcion de mapeo empareja la info obtenida con el model que creamos aca
        }
    }
    
    public CancionModel getCancion(int id) throws Exception { // esto representa lo que hacemos con thunder
        try (CloseableHttpClient cancion = HttpClients.createDefault()) {
            String url = BASE_URL + "/" + id; 
            HttpGet request = new HttpGet(url);
            
            ClassicHttpResponse response = (ClassicHttpResponse) cancion.execute(request);
            InputStream is = response.getEntity().getContent();
            return mapper.readValue(is, CancionModel.class);
        }
    }

    // POST crear cliente - CancionModel es el tipo de dato basicamente
    public CancionModel createCancion(CancionModel c) throws Exception {
        try (CloseableHttpClient cancion = HttpClients.createDefault()) {
            HttpPost request = new HttpPost(BASE_URL + "/create");//terminas de hacer la route
            String json = mapper.writeValueAsString(c); //Esto lo mapea como un String bascicamente

            request.setEntity(EntityBuilder.create()//asigna una nueva entidad, el EntityBuilder 
                    .setText(json)//escribe como un texto
                    .setContentType(ContentType.APPLICATION_JSON) //lo caonvierte a type
                    .build());//construye el json como tal

            ClassicHttpResponse response = (ClassicHttpResponse) cancion.execute(request);// ejecuta el URI
            InputStream is = response.getEntity().getContent();//esto es para que lo devuelva y ver el contenido de la respuesta
            return mapper.readValue(is, CancionModel.class);//
        }
    }
    
    public CancionModel updateCancion(int id, CancionModel c) throws Exception {
        try (CloseableHttpClient cancion = HttpClients.createDefault()){
            HttpPut request = new HttpPut(BASE_URL+"/update/"+id);
            String json = mapper.writeValueAsString(c);
            
            request.setEntity(EntityBuilder.create()
                    .setText(json)
                    .setContentType(ContentType.APPLICATION_JSON)
                    .build());
            ClassicHttpResponse response = (ClassicHttpResponse) cancion.execute(request);
            InputStream is = response.getEntity().getContent();
            return mapper.readValue(is, CancionModel.class);
        }
    }
    
    public void deleteCancion (int id) throws Exception{
        try (CloseableHttpClient cancion = HttpClients.createDefault()){
            HttpDelete request = new HttpDelete (BASE_URL+"/delete/"+id);
            cancion.execute(request).close();
        }
    }
    
}