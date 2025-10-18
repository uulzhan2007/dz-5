import {Card} from "antd"
import {useNavigate} from "react-router-dom"
import {Button} from "antd"

const AuthPage = () => {
    const navigate = useNavigate()

    return (
        <div style={{minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Card title="Авторизация" style={{width: 400}}>
                <div style={{display: 'flex', gap: 16, flexDirection: 'column'}}>
                    <Button type="primary" block onClick={() => navigate('/signin')}>Войти</Button>
                    <Button type="default" block onClick={() => navigate('/signup')}>Зарегистрироваться</Button>
                </div>
            </Card>
        </div>
    )
}



export default AuthPage