<%@ page language="java"  isELIgnored="false"   import="java.util.* , com.upgrad.springmvc.entity.*"  contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
    
    

<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Insert title here</title>

<link href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-MKn5NWVBEuQXJE7TSKSgPUmMiSCmVTfCsR+VSSeQpHnoyJQZZFn/kBn+Ht5jZDPQ" crossorigin="anonymous">
<script type="module" src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js" integrity="sha384-+PW0IDVGGwmpaBQvcXY+W0BcpHpITFB3dSfSoGvDdHtLbrLpSbpGcvtQRM/BJpz+" crossorigin="anonymous"></script>


</head>
<body>



	<h1 class="alert theme-success">Success Page</h1>
	
	Employee Records: 
	
	${ emplist } <br>
	
	
	<div class="container col-md-5">
	<table  class="table  theme-primary">
	<tr><th>EID </th> <th>ENAME </th>  <th>SALARY </th> </tr>
	
	
	<%
	
	List<Employee> list = (List)	session.getAttribute("emplist");
	
		for(Employee e : list){
			
			out.print("<tr> <td> "+ e.getEid() +" </td>  <td>"+ e.getEname()+" </td>  <td>"+ e.getSalary() +" </td>   </tr>  ");
			
		}
			
		%>
		
		
	</table>	
		
		</div>	
			
			
		
		
			
	
	
	
	
	
	
	

</body>
</html>  