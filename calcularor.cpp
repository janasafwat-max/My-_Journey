#include <iostream>  // used for input and output operations .
#include <cmath> // math library used for mathmatical functions like pow() & sqrt() .
using namespace std; // aloows us to use standard library names without prefixing them with std:: .نستخدمcoutوcinمنغير مانحط قبلهم std::
// basic operations functions 
double add(double a, double b) //return type "double" for the decimal number , "add" the name of the function  , "double a , double b " the parameters of the function
{
	return a + b; // return the result of the addition operation 
}// this function takes two numbers ,add them and retyrn the result .
double substract(double a, double b) // thi function substract the second number from the first number 
{
	return a - b;
}
double multiply(double a, double b)
{
	return a * b;
}
double divide(double a, double b)//divides the first number by the second number 
{
	return a / b;
}
double power(double a, double b)//pow() from the cmath library , we take the base then the exponent , pow (2,3) =2^3
{
	return pow(a, b);
}
double modulus(int a, int b) // هنا استخدمنا int بدل double لاننا نريد ان تكون الارقام صحيحة فقط و لان % لا تعمل مع الارقام العشرية
{
	return a % b;
}
double squareroot(double a)
{
	return sqrt(a);
}
double percentage(double number, double percent)
{
	return (number * percent) / 100;
}
//main function
int main()
{
	int choice; // choice variable to store the user's choice of operation

	do {
		cout << "\n===== Welcome to jojo's calculator! =====\n";

		// \n means escape sequence  تنقل الكتابه لسطر جديد
		cout << "1. addition (+)\n";
		cout << "2. substraction (-)\n";
		cout << "3.multiplication (*)\n";
		cout << "4.division (/)\n";
		cout << "5.power (a^b)\n";
		cout << "6.modulus (%)\n";
		cout << "7.square root (√)\n";
		cout << "8.percentage (%)\n";
		cout << "0. exit\n";

		cout << "\nchoosw an opration to perform: ";
		cin >> choice;

		double num1, num2;//declare two variables to store the numbers
		//switch statments
		switch (choice)
		{
		case 1:
			cout << "enter two numbers : ";
			cin >> num1 >> num2;
			cout << "result = " << add(num1, num2);
			break;//exits the switch statment
		case 2:
			cout << "enter two numbers: ";
			cin >> num1 >> num2;
			cout << "result = " << substract(num1, num2);
			break;
		case 3:
			cout << "enter two numbers : ";
			cin >> num1 >> num2;
			cout << "result = " << multiply(num1, num2);
			break;
		case 4:
			cout << "enter two numbers : ";
			cin >> num1 >> num2;
			if (num2 == 0) // استخدمنا if else عشان نتحقق من num 2 و نتجنب ال erorr  , == means comparision . 
				cout << "erorr : cannot divide ny zero! ";
			else
				cout << "result = " << divide(num1, num2);
			break;
		case 5:
			cout << "enter base and exponent : ";
			cin >> num1 >> num2;
			cout << "result =  " << power(num1, num2);
			break;
		case 6:
			cout << "enter two numbers : ";
			cin >> num1 >> num2;
			if (num2 == 0)
				cout << "erorr : cannot divide ny zero! ";
			else
				cout << "result = " << modulus((int)num1, (int)num2);
			break;
		case 7:
			cout << "enter number : ";
			cin >> num1;
			if (num1 < 0) //بنتاكد ان الرقم مش سالب عشان نتجنب الerorr في الجدر التربيعي
				cout << "erorr invalid number!";
			else
				cout << "result = " << squareroot(num1);
			break;

		case 8:
			cout << "enter number and percetage : ";
			cin >> num1 >> num2;
			cout << "result =  " << percentage(num1, num2);
			break;
		case 0:
			cout << "thanks for using my calculator !";
			break;
		default:  // handles invalid choices entered by the user .
			cout << "invalid choice ! please try again. ";
		}

		cout << "\n";
	} while (choice != 0); //اول ما المستخدم يدخل 0 الكونديشن بتبقا false و الloopبتقف
	return 0;
}












