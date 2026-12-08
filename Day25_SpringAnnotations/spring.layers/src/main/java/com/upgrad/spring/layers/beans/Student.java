package com.upgrad.spring.layers.beans;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Component("s1")
public class Student {
	
		private int sid;
		private String sname;
		private double fee;
		
		@Autowired
		private  Course course;
		
		
		public Student() {
			
			
			
		}


		public Student(int sid, String sname, double fee, Course course) {
			super();
			this.sid = sid;
			this.sname = sname;
			this.fee = fee;
			this.course = course;
		}


		public int getSid() {
			return sid;
		}


		public void setSid(int sid) {
			this.sid = sid;
		}


		public String getSname() {
			return sname;
		}


		public void setSname(String sname) {
			this.sname = sname;
		}


		public double getFee() {
			return fee;
		}


		public void setFee(double fee) {
			this.fee = fee;
		}


		public Course getCourse() {
			return course;
		}


		public void setCourse(Course course) {
			this.course = course;
		}
		
		
	

}
