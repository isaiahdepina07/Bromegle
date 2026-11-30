from flask import Flask, render_template, request
from flask_socketio import SocketIO, emit

#init flask
app = Flask(__name__, template_folder='../templates', static_folder='../static')
#define a key (necessary just to start it, not important right now)
app.config['SECRET_KEY'] = 'secret!'
#make a socket
socketio = SocketIO(app)
#define a variable that tracks a queue of waiting users
waiting = None

# serve index.html to user
@app.route('/')
def index():
    return render_template('index.html')


#listen for connections
@socketio.on('connect')
def handle_connect():
    print("Someone connected!")

# listen for chat messages
@socketio.on('chat_message')
def handle_message(data):
    print(f"Python received: {data}")
    # Broadcast that message out to ALL connected browsers
    emit('new_message', data, broadcast=True)

#listen for people who need a partner
@socketio.on('find_partner')
def handle_find_partner():
    global waiting

    #grab the user
    user = request.sid
    print(f"{request.sid} wants a partner")

    if waiting is None:
        waiting = user
        print(f"{user} is waiting")
    else:
        print(f"matched {user} with {waiting}")
        emit("matched", {"partner": user, "initiator": True}, to=waiting)
        emit("matched", {"partner": waiting, "initiator": False}, to=user)
        waiting = None


@socketio.on("offer")
def handle_offer(data):
    emit("offer", {"from": request.sid, "offer": data["offer"]}, to=data["to"])

@socketio.on("answer")
def handle_answer(data):
    emit("answer", {"answer": data["answer"]}, to=data["to"])

#relays an ICE candidate from one user to another
@socketio.on("ice_candidate")
def handle_ice_candidate(data):
    emit("ice_candidate", {"candidate": data["candidate"]}, to=data["to"])

@app.route('/api/ping')
def ping():
    return {"message": "Python received your request!", "status": "online"}

if __name__ == '__main__':
    socketio.run(app, allow_unsafe_werkzeug=True)
