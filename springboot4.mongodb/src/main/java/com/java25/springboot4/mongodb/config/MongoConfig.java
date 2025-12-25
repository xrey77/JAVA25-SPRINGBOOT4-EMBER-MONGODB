package com.java25.springboot4.mongodb.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.mongodb.config.EnableMongoAuditing;
import org.springframework.data.mongodb.core.convert.MongoCustomConversions;
import org.springframework.data.mongodb.core.convert.MongoCustomConversions.BigDecimalRepresentation;
import com.mongodb.reactivestreams.client.MongoClient;
import com.mongodb.reactivestreams.client.MongoClients;
import org.springframework.data.mongodb.core.ReactiveMongoTemplate;
import org.springframework.data.mongodb.core.SimpleReactiveMongoDatabaseFactory;

@Configuration
@EnableMongoAuditing
public class MongoConfig {
		
	  @Bean
	    public MongoClient reactiveMongoClient() {
	        return MongoClients.create("mongodb://rey:rey@localhost:27017");
	    }

	    @Bean
	    public ReactiveMongoTemplate reactiveMongoTemplate(MongoClient mongoClient) {
	        return new ReactiveMongoTemplate(new SimpleReactiveMongoDatabaseFactory(mongoClient, "springboot4"));
	    }	
	
	
	    @Bean
	    public MongoCustomConversions mongoCustomConversions() {
	        return MongoCustomConversions.create(config -> 
	            config.bigDecimal(BigDecimalRepresentation.DECIMAL128)
	        );
	    }    		
}