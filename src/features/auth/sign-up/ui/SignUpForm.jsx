import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button, message } from 'antd';
import axios from '/src/api/axios';

const SignUpForm = () => {
  const navigate = useNavigate();

  const onFinish = async (values) => {
    if (values.password !== values.confirmPassword) {
      message.error('Пароли не совпадают');
      return;
    }
    try {
      await axios.post('/auth/register', {
        username: values.username,
        email: values.email,
        password: values.password
      });
      message.success('Регистрация успешна!');
      navigate('/signin');
    } catch (err) {
      message.error(err.response?.data?.message || 'Ошибка регистрации');
    }
  };

  return (
    <>
      <Form layout="vertical" autoComplete="off" onFinish={onFinish} style={{ maxWidth: 400, margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center' }}>Регистрация</h2>
        <Form.Item label="Имя пользователя" name="username" rules={[{ required: true, message: 'Введите имя пользователя!' }]}> 
          <Input placeholder="username" />
        </Form.Item>
        <Form.Item label="Email" name="email" rules={[{ required: true, message: 'Введите email!' }, { type: 'email', message: 'Некорректный email!' }]}> 
          <Input placeholder="you@example.com" />
        </Form.Item>
        <Form.Item label="Пароль" name="password" rules={[{ required: true, message: 'Введите пароль!' }]}> 
          <Input.Password placeholder="********" />
        </Form.Item>
        <Form.Item label="Повторите пароль" name="confirmPassword" rules={[{ required: true, message: 'Повторите пароль!' }]}> 
          <Input.Password placeholder="********" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Зарегистрироваться
          </Button>
        </Form.Item>
      </Form>
      <Button type="link" block onClick={() => navigate('/signin')} style={{ marginTop: 8 }}>
        Уже есть аккаунт? Войти
      </Button>
    </>
  );
};

export default SignUpForm;
