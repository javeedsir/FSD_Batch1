
<%@ page language="java"    import="java.util.*"             contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Insert title here</title>
</head>
<body>
	<h1>WELCOME TO JSP</h1>
	 Hello friends! <br/>


 
	 <%
	 int  amount = 100;
	 
	 out.print("Amount is : "+amount +"<br>");
	 
	 String str = "javeed";
	 
	 out.print("Your name is : "+str +"<br>");
	 
	 List<String> list = new ArrayList<String>();
	 
	 		list.add("King");  list.add("Tarun"); list.add("Vedanth");
	 		
	 		out.print(list);
	 
	 
	 %>
	 
	 
	 
	 <!-- JSP Expression -->
	 
	 <%=  str  %>
	 
	 
	 
	 <!-- JSP Declaration for  java instance and static variables -->
	 
	 <%! 
	 
	 
	 	 private int eid;
	 	private String ename;
	 	
	 	static  double salary;
	 	
	 	public  void m1(){
	 		
	 			String city;
	 		
	 	}
	 
	 
	 %>
	 
	 
	 
	 
	 
	 
	 
	 
	 
	 

</body>
</html>