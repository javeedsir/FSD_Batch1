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
	
	
	
	<table class="table theme-info">
	
		<tr><th>EID</th>  <th>ENAME</th>  <th>SALARY</th> </tr>
	
		<% 
		
	List<Employee>  list = (List) session.getAttribute("emplist");
		
			out.print(list);
		
				for(Employee emp:list){
					
						out.print(emp);
					
				}
		
		
		/* 
				list.forEach((emp)->{ 
					
					out.print(emp);
					
					//out.print("<tr> <td> "+emp.getEid() +"</td> <td>"+ emp.getEname() + "</td> <td>"+emp.getSalary()+" </td>   </tr>");
				}); */
				
		
		
		
		%>
	
	
		
				
	
	
	
	</table>
	
	
	
	
	

</body>
</html>  