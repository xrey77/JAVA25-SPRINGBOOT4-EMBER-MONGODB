package com.java25.springboot4.mongodb.entities;


import java.time.Instant;
import java.util.Collection;
import java.util.Collections;
import java.util.HashSet;
import java.util.Set;
import java.util.stream.Collectors;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

@Document(collection = "users")
public class User implements UserDetails  {
	
	private static final long serialVersionUID = 1099698207738370733L;
	private Set<String> roleIds = new HashSet<>(); 	
	
	@Id
	private String id;
	private String firstname;
    private String lastname;
    private String email;
    private String mobile;
    private String username;
    private String password;
    private String userpic;
    private Integer isactivated;
    private Integer isblocked;
    private Integer mailtoken;
    private String secret;
    private String qrcodeurl;
    
    @CreatedDate
    @Field("created_at")
    private Instant createdAt;    
    
    @CreatedDate
    @Field("updated_at")
    private Instant updatedAt;    
    
    
    public String getId() {
		return id;
	}

	public void setId(String id) {
		this.id = id;
	}

	public String getFirstname() {
		return firstname;
	}

	public void setFirstname(String firstname) {
		this.firstname = firstname;
	}

	public String getLastname() {
		return lastname;
	}

	public void setLastname(String lastname) {
		this.lastname = lastname;
	}		

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public String getMobile() {
		return mobile;
	}

	public void setMobile(String mobile) {
		this.mobile = mobile;
	}

	public String getUsername() {
		return username;
	}

	public void setUsername(String username) {
		this.username = username;
	}

	public String getPassword() {
		return password;
	}

	public void setPassword(String password) {
		this.password = password;
	}

	public String getUserpic() {
		return userpic;
	}

	public void setUserpic(String userpic) {
		this.userpic = userpic;
	}

	public Integer getIsactivated() {
		return isactivated;
	}

	public void setIsactivated(Integer isactivated) {
		this.isactivated = isactivated;
	}

	public Integer getIsblocked() {
		return isblocked;
	}

	public void setIsblocked(Integer isblocked) {
		this.isblocked = isblocked;
	}

	public Integer getMailtoken() {
		return mailtoken;
	}

	public void setMailtoken(Integer mailtoken) {
		this.mailtoken = mailtoken;
	}

	public String getSecret() {
		return secret;
	}

	public void setSecret(String secret) {
		this.secret = secret;
	}

	public String getQrcodeurl() {
		return qrcodeurl;
	}

	public void setQrcodeurl(String qrcodeurl) {
		this.qrcodeurl = qrcodeurl;
	}
	

	public Instant getCreatedAt() {
		return createdAt;
	}

	public void setCreatedAt(Instant createdAt) {
		this.createdAt = createdAt;
	}

	public Instant getUpdatedAt() {
		return updatedAt;
	}

	public void setUpdatedAt(Instant updatedAt) {
		this.updatedAt = updatedAt;
	}


    public void setRoleIds(Set<String> roleIds) {
        this.roleIds = roleIds;
    }
    
    
    public Set<String> getRoleIds() {
		return roleIds;
	}

	public void addRoleId(String roleId) {
        if (this.roleIds == null) {
            this.roleIds = new HashSet<>();
        }
        this.roleIds.add(roleId);
    }	
	
	
	@Override
	public Collection<? extends GrantedAuthority> getAuthorities() {
	    if (this.roleIds == null) {
	        return Collections.emptyList();
	    }
	    return this.roleIds.stream()
	            .map(SimpleGrantedAuthority::new) // Assumes roleIds contains strings like "ROLE_USER"
	            .collect(Collectors.toSet());
	}	

    @Override public boolean isAccountNonExpired() { return true; }
    @Override public boolean isAccountNonLocked() { return isblocked == 0; }
    @Override public boolean isCredentialsNonExpired() { return true; }
    @Override public boolean isEnabled() { return isactivated == 1; }

}