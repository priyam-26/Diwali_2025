from flask import Flask, render_template
import random

app = Flask(__name__)

WISHES = [
    "Happy Diwali ✨✨ — May your code compile on the first run!",
    "Wishing your light, peace and bug-free nights 🪔",
    "May your logs be readable and your loops terminate. Happy Diwali!",
    "Light up a diya, push good vibes — Happy Diwali!"
]

@app.route("/")
def index():
    wish = random.choice(WISHES)
    return render_template("index.html", wish=wish)

if __name__ == "__main__":
    app.run(debug=True, host="127.0.0.1", port=5000)