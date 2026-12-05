<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Insert title here</title>
</head>
<body>

	<h1>JSP TWO PAGE</h1>
	
	
 Name from One.jsp to Two.jsp : 	<%=  request.getAttribute("uname") %>
 
 
 <%@ include file="three.jsp" %>

</body>
</html>