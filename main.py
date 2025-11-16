def on_button_pressed_a():
    global stack, GameOver
    if row == 4:
        stack = column
    else:
        if column != stack:
            GameOver = 1
input.on_button_pressed(Button.A, on_button_pressed_a)

stack = 0
row = 0
column = 0
GameOver = 0
GameOver = 0
column = 2
row = 4
speed = 500
direction = 1

def on_forever():
    global column, direction
    if GameOver == 0:
        led.plot(column, row)
        basic.pause(speed)
        led.unplot(column, row)
        column += direction
        if column == 0 or column == 4:
            direction = direction * -1
basic.forever(on_forever)
