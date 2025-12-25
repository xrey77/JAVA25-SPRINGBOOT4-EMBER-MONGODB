package com.java25.springboot4.mongodb.entities;


import java.io.Serializable;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "roles")
public class Role implements Serializable {	
	private static final long serialVersionUID = 7111782238850933688L;

	@Id
    private String id;

    private String name;


    public Role() {}

    public Role(String name) {
        this.name = name;
    }


    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
}