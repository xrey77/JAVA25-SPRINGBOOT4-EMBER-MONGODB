package com.java25.springboot4.mongodb.dto;

import org.bson.types.Decimal128;

public class ProductDto {

	private String id;
	private String category;
	private String descriptions;
	private Integer qty;
	private String unit;
	private Decimal128 costprice;
	private Decimal128 sellprice;
	private Decimal128 saleprice;
	private String productpicture;
	private Integer alertstocks;
	private Integer criticalstocks;
	
	public String getId() {
		return id;
	}
	public void setId(String id) {
		this.id = id;
	}
	public String getCategory() {
		return category;
	}
	public void setCategory(String category) {
		this.category = category;
	}
	public String getDescriptions() {
		return descriptions;
	}
	public void setDescriptions(String descriptions) {
		this.descriptions = descriptions;
	}
	public Integer getQty() {
		return qty;
	}
	public void setQty(Integer qty) {
		this.qty = qty;
	}
	public String getUnit() {
		return unit;
	}
	public void setUnit(String unit) {
		this.unit = unit;
	}
	public Decimal128 getCostprice() {
		return costprice;
	}
	public void setCostprice(Decimal128 costprice) {
		this.costprice = costprice;
	}
	public Decimal128 getSellprice() {
		return sellprice;
	}
	public void setSellprice(Decimal128 sellprice) {
		this.sellprice = sellprice;
	}
	public Decimal128 getSaleprice() {
		return saleprice;
	}
	public void setSaleprice(Decimal128 saleprice) {
		this.saleprice = saleprice;
	}
	public String getProductpicture() {
		return productpicture;
	}
	public void setProductpicture(String productpicture) {
		this.productpicture = productpicture;
	}
	public Integer getAlertstocks() {
		return alertstocks;
	}
	public void setAlertstocks(Integer alertstocks) {
		this.alertstocks = alertstocks;
	}
	public Integer getCriticalstocks() {
		return criticalstocks;
	}
	public void setCriticalstocks(Integer criticalstocks) {
		this.criticalstocks = criticalstocks;
	}		
}