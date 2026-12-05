<%@ page language="java"  isELIgnored="false"   contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Insert title here</title>
</head>
<body>

<h1>JSP THREE PAGE</h1>


Scriplet: <br>

 <%
 
   Integer sal = (Integer)	session.getAttribute("salary");
 
 		out.print("salary is :"+sal);
 
 
 %>
 <br>
 JSP Expression: <br>
 
 Salary :<%=   session.getAttribute("salary") %>
 
 
 
 
 <br>
 EL - Expression:
 
 ${ salary }
 

</body>
</html>