<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Insert title here</title>
</head>
<body>

<h1>JSP ONE PAGE</h1>


 <% 
 
 
 	 request.setAttribute("uname", "vedanth");
 	
 	session.setAttribute("salary", 90000);
 
 	
 %>
 
 Hello : <%=  request.getAttribute("uname") %>
 
 
 
 <%@ include file="two.jsp" %>

</body>
</html>