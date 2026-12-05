<%@ page language="java"  isELIgnored="false" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Insert title here</title>
</head>
<body>

 <h1>OUTPUT PAGE</h1>
 
 Employee Details : <br>
 
 ${ emp }

<br>
JSP Get Action:  <br>

<jsp:useBean id="emp"  class="com.upgrad.mvc.pojo.Employee" scope="session"></jsp:useBean>

<jsp:getProperty property="eid" name="emp"/> 
<jsp:getProperty property="ename" name="emp"/>
<jsp:getProperty property="salary" name="emp"/>


</body>
</html>