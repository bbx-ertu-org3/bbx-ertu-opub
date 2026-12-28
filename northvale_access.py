def can_ship(order):
    if order.checked:
        log(order)
        return True
    return False
